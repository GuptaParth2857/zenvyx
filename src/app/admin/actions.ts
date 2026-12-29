"use server";

import { cookies } from "next/headers";
import { createHash } from "node:crypto";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export type Submission = {
    id: string;
    name: string;
    email: string;
    project_type: string | null;
    budget: string | null;
    message: string;
    status: string | null;
    notes: string | null;
    created_at: string;
};

const COOKIE_NAME = "zenvyx_admin";

function expectedToken() {
    const pass = process.env.ADMIN_PASSWORD || "";
    return createHash("sha256").update(`${pass}:zenvyx_salt_2026`).digest("hex");
}

export async function isAdminLoggedIn(): Promise<boolean> {
    const pass = process.env.ADMIN_PASSWORD;
    if (!pass) return false;
    const store = await cookies();
    const token = store.get(COOKIE_NAME)?.value;
    return token === expectedToken();
}

export async function loginAdmin(password: string): Promise<{ ok: boolean; error?: string }> {
    const actual = process.env.ADMIN_PASSWORD;
    if (!actual) {
        return { ok: false, error: "ADMIN_PASSWORD .env.local mein set nahi hai." };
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
        maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    return { ok: true };
}

export async function logoutAdmin(): Promise<void> {
    const store = await cookies();
    store.delete(COOKIE_NAME);
}

export async function getSubmissions(): Promise<{
    ok: boolean;
    data?: Submission[];
    error?: string;
}> {
    if (!(await isAdminLoggedIn())) {
        return { ok: false, error: "Unauthorized" };
    }

    try {
        const supabase = getSupabaseAdmin();
        const { data, error } = await supabase
            .from("contact_submissions")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) throw error;
        return { ok: true, data: (data || []) as Submission[] };
    } catch (err) {
        console.error(err);
        return {
            ok: false,
            error: err instanceof Error ? err.message : "Failed to load submissions",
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

    try {
        const supabase = getSupabaseAdmin();
        const { error } = await supabase
            .from("contact_submissions")
            .update(updates)
            .eq("id", id);

        if (error) throw error;
        return { ok: true };
    } catch (err) {
        console.error(err);
        return {
            ok: false,
            error: err instanceof Error ? err.message : "Update failed",
        };
    }
}

export async function deleteSubmission(id: string): Promise<{ ok: boolean; error?: string }> {
    if (!(await isAdminLoggedIn())) {
        return { ok: false, error: "Unauthorized" };
    }

    try {
        const supabase = getSupabaseAdmin();
        const { error } = await supabase
            .from("contact_submissions")
            .delete()
            .eq("id", id);

        if (error) throw error;
        return { ok: true };
    } catch (err) {
        console.error(err);
        return {
            ok: false,
            error: err instanceof Error ? err.message : "Delete failed",
        };
    }
}