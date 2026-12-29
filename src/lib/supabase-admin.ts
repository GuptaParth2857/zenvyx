import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export function getSupabaseConfigStatus() {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

    return {
        hasUrl: Boolean(url),
        hasServiceKey: Boolean(serviceKey),
        hasAnonKey: Boolean(anonKey),
    };
}

export function getSupabaseWriteClient(): {
    client: SupabaseClient;
    mode: "service" | "anon";
} | null {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url) return null;

    if (serviceKey) {
        return {
            client: createClient(url, serviceKey, {
                auth: { persistSession: false, autoRefreshToken: false },
            }),
            mode: "service",
        };
    }

    if (anonKey) {
        return {
            client: createClient(url, anonKey, {
                auth: { persistSession: false, autoRefreshToken: false },
            }),
            mode: "anon",
        };
    }

    return null;
}