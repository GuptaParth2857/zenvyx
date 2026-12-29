"use server";

import { cookies } from "next/headers";
import { createHash } from "node:crypto";
import {
    getSupabaseConfigStatus,
    getSupabaseWriteClient,
} from "@/lib/supabase-admin";
import {
    deleteMemorySubmission,
    getMemorySubmissions,
    updateMemorySubmission,
    type StoredSubmission,
} from "@/lib/contact-store";

export type Submission = StoredSubmission;

export type AdminDiagnostics = {
    hasUrl: boolean;
    hasServiceKey: boolean;
    hasAnonKey: boolean;
    hasAdminPassword: boolean;
    tableError?: string;
    tableCode?: string;
    tableHint?: string;
    columnsWarning?: string;
};

export type AdminOverview = {
    ok: boolean;
    data: Submission[];
    error?: string;
    warning?: string;
    mode: "supabase" | "memory-dev" | "unconfigured";
    diagnostics: AdminDiagnostics;
};

const COOKIE_NAME = "zenvyx_admin";

function expectedToken() {
    const pass = process.env.ADMIN_PASSWORD || "";
    return createHash("sha256").update(`${pass}:zenvyx_salt_2026`).digest("hex");
}

function extractError(err: unknown): {
    message: string;
    code?: string;
    hint?: string;
} {
    if (err instanceof Error) return { message: err.message };
    if (typeof err === "object" && err !== null) {
        const anyErr = err as Record<string, unknown>;
        const message = String(
            anyErr.message ||
            anyErr.error_description ||
            anyErr.details ||
            JSON.stringify(err)
        );
        return {
            message,
            code: anyErr.code ? String(anyErr.code) : undefined,
            hint: anyErr.hint ? String(anyErr.hint) : undefined,
        };
    }
    return { message: String(err) };
}

export async function isAdminLoggedIn(): Promise<boolean> {
    const pass = process.env.ADMIN_PASSWORD;
    if (!pass) return false;
    const store = await cookies();
    const token = store.get(COOKIE_NAME)?.value;
    return token === expectedToken();
}

export async function loginAdmin(
    password: string
): Promise<{ ok: boolean; error?: string }> {
    const actual = process.env.ADMIN_PASSWORD;
    if (!actual) {
        return {
            ok: false,
            error:
                "ADMIN_PASSWORD .env.local mein set nahi hai. File mein ADMIN_PASSWORD=... add karke server restart kar.",
        };
    }
    if (password !== actual) {
        return { ok: false, error: "Galat password!" };
    }

    const store = await cookies();
    store.set(COOKIE_NAME, expectedToken(), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
    });

    return { ok: true };
}

export async function logoutAdmin(): Promise<void> {
    const store = await cookies();
    store.delete(COOKIE_NAME);
}

export async function getAdminOverview(): Promise<AdminOverview> {
    const baseDiag: AdminDiagnostics = {
        ...getSupabaseConfigStatus(),
        hasAdminPassword: Boolean(process.env.ADMIN_PASSWORD),
    };

    if (!(await isAdminLoggedIn())) {
        return {
            ok: false,
            data: [],
            error: "Unauthorized",
            mode: "unconfigured",
            diagnostics: baseDiag,
        };
    }

    const writeInfo = getSupabaseWriteClient();

    if (!writeInfo) {
        return {
            ok: true,
            data: getMemorySubmissions(),
            mode: "memory-dev",
            warning:
                process.env.NODE_ENV === "production"
                    ? "Supabase env variables missing — production mein leads save nahi honge."
                    : "Supabase configure nahi hai — abhi Local Dev Memory Store use ho raha hai. (Server restart pe data clear ho sakta hai).",
            diagnostics: baseDiag,
        };
    }

    try {
        const { data, error } = await writeInfo.client
            .from("contact_submissions")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            const ex = extractError(error);
            baseDiag.tableError = ex.message;
            baseDiag.tableCode = ex.code;
            baseDiag.tableHint = ex.hint;

            if (process.env.NODE_ENV !== "production") {
                return {
                    ok: true,
                    data: getMemorySubmissions(),
                    mode: "memory-dev",
                    warning: `Supabase query failed (${ex.code || "error"}): ${ex.message}. Local memory fallback active.`,
                    diagnostics: baseDiag,
                };
            }

            return {
                ok: false,
                data: [],
                mode: "supabase",
                error: `Supabase error: ${ex.message}${ex.hint ? ` — ${ex.hint}` : ""}`,
                diagnostics: baseDiag,
            };
        }

        const rows = (data || []) as Submission[];
        const normalized = rows.map((r) => ({
            ...r,
            status: r.status || "new",
            notes: r.notes || "",
        }));

        // status/notes columns check (missing hone par warning)
        const colCheck = await writeInfo.client
            .from("contact_submissions")
            .select("id,status,notes")
            .limit(1);

        if (colCheck.error) {
            const cex = extractError(colCheck.error);
            baseDiag.columnsWarning = `Missing columns? ${cex.message}. Neeche SQL run kar.`;
        }

        return {
            ok: true,
            data: normalized,
            mode: "supabase",
            diagnostics: baseDiag,
        };
    } catch (err) {
        const ex = extractError(err);
        baseDiag.tableError = ex.message;
        baseDiag.tableCode = ex.code;
        baseDiag.tableHint = ex.hint;

        if (process.env.NODE_ENV !== "production") {
            return {
                ok: true,
                data: getMemorySubmissions(),
                mode: "memory-dev",
                warning: `Supabase connection failed: ${ex.message}. Local memory fallback active.`,
                diagnostics: baseDiag,
            };
        }

        return {
            ok: false,
            data: [],
            mode: "supabase",
            error: `Supabase connection failed: ${ex.message}`,
            diagnostics: baseDiag,
        };
    }
}

export async function updateSubmission(
    id: string,
    updates: { status?: string; notes?: string }
): Promise<{ ok: boolean; error?: string }> {
    if (!(await isAdminLoggedIn())) {
        return { ok: false, error: "Unauthorized" };
    }

    if (id.startsWith("mem_")) {
        updateMemorySubmission(id, updates);
        return { ok: true };
    }

    const info = getSupabaseWriteClient();
    if (!info) {
        updateMemorySubmission(id, updates);
        return { ok: true };
    }

    const { error } = await info.client
        .from("contact_submissions")
        .update(updates)
        .eq("id", id);

    if (error) {
        const ex = extractError(error);
        return {
            ok: false,
            error: `${ex.message}${ex.code ? ` (${ex.code})` : ""}`,
        };
    }

    return { ok: true };
}

export async function deleteSubmission(
    id: string
): Promise<{ ok: boolean; error?: string }> {
    if (!(await isAdminLoggedIn())) {
        return { ok: false, error: "Unauthorized" };
    }

    if (id.startsWith("mem_")) {
        deleteMemorySubmission(id);
        return { ok: true };
    }

    const info = getSupabaseWriteClient();
    if (!info) {
        deleteMemorySubmission(id);
        return { ok: true };
    }

    const { error } = await info.client
        .from("contact_submissions")
        .delete()
        .eq("id", id);

    if (error) {
        const ex = extractError(error);
        return {
            ok: false,
            error: `${ex.message}${ex.code ? ` (${ex.code})` : ""}`,
        };
    }

    return { ok: true };
}