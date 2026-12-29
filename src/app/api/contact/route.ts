import { NextResponse, after } from "next/server";
import { getSupabaseWriteClient } from "@/lib/supabase-admin";
import { addMemorySubmission } from "@/lib/contact-store";

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const name = String(body.name || "").trim();
        const email = String(body.email || "").trim();
        const projectType = String(body.projectType || "").trim();
        const budget = String(body.budget || "").trim();
        const message = String(body.message || "").trim();

        if (!name || !email || !message) {
            return NextResponse.json(
                { ok: false, error: "Name, email aur message required hain." },
                { status: 400 }
            );
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json(
                { ok: false, error: "Valid email address daal." },
                { status: 400 }
            );
        }

        let savedId = "";
        let savedMode: "supabase" | "memory-dev" = "memory-dev";
        let warning: string | undefined;

        const writeInfo = getSupabaseWriteClient();

        if (writeInfo) {
            const { data, error } = await writeInfo.client
                .from("contact_submissions")
                .insert({
                    name,
                    email,
                    project_type: projectType || null,
                    budget: budget || null,
                    message,
                })
                .select("id")
                .single();

            if (error) {
                const msg =
                    (error as { message?: string })?.message || JSON.stringify(error);

                if (process.env.NODE_ENV === "production") {
                    return NextResponse.json(
                        { ok: false, error: `Database save failed: ${msg}` },
                        { status: 500 }
                    );
                }

                const mem = addMemorySubmission({
                    name,
                    email,
                    project_type: projectType || null,
                    budget: budget || null,
                    message,
                });
                savedId = mem.id;
                warning = `Supabase insert failed (${msg}); local dev memory mein save kiya.`;
            } else {
                savedId = data?.id || "";
                savedMode = "supabase";
            }
        } else {
            if (process.env.NODE_ENV === "production") {
                return NextResponse.json(
                    { ok: false, error: "Database configured nahi hai (Supabase env missing)." },
                    { status: 500 }
                );
            }
            const mem = addMemorySubmission({
                name,
                email,
                project_type: projectType || null,
                budget: budget || null,
                message,
            });
            savedId = mem.id;
            warning = "Supabase configured nahi hai — local dev memory mein save kiya.";
        }

        // Background email notification (response ko block nahi karega)
        after(async () => {
            try {
                await fetch("https://formsubmit.co/ajax/contact.zenvyx@gmail.com", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", Accept: "application/json" },
                    body: JSON.stringify({
                        name,
                        email,
                        projectType: projectType || "-",
                        budget: budget || "-",
                        message,
                        _subject: "🚀 New Project Inquiry — Zenvyx Website",
                        _template: "table",
                        _captcha: "false",
                    }),
                });
            } catch {
                // ignore email errors
            }
        });

        return NextResponse.json({ ok: true, id: savedId, mode: savedMode, warning });
    } catch (err) {
        return NextResponse.json(
            { ok: false, error: err instanceof Error ? err.message : "Invalid request" },
            { status: 500 }
        );
    }
}