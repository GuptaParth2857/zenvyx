"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
    deleteSubmission,
    getAdminOverview,
    isAdminLoggedIn,
    loginAdmin,
    logoutAdmin,
    updateSubmission,
    type AdminDiagnostics,
    type Submission,
} from "./actions";

/* ============================================
   ICONS
   ============================================ */
const IconLock = () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
);
const IconEye = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);
const IconEyeOff = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
    </svg>
);
const IconRefresh = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5M5.64 18.36A9 9 0 0119.07 7.05M18.36 5.64A9 9 0 014.93 16.95" />
    </svg>
);
const IconSearch = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
    </svg>
);
const IconMail = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
);
const IconTrash = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
);
const IconArrowLeft = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
);
const IconDownload = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
);
const IconGrid = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
    </svg>
);
const IconKanban = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125z" />
    </svg>
);
const IconCopy = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 00-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 01-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5a3.375 3.375 0 00-3.375-3.375H9.75" />
    </svg>
);
const IconCheck = () => (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
);
const IconX = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);
const IconAlert = () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
    </svg>
);
const IconSparkles = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
);

/* ============================================
   HELPERS
   ============================================ */
function formatDate(iso: string) {
    try {
        return new Date(iso).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    } catch {
        return iso;
    }
}

function relativeTime(iso: string) {
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "abhi abhi";
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d ago`;
    return formatDate(iso);
}

function initials(name: string) {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() || "")
        .join("") || "Z";
}

const avatarGradients = [
    "from-violet-500 to-fuchsia-500",
    "from-cyan-500 to-blue-500",
    "from-emerald-500 to-teal-500",
    "from-amber-500 to-orange-500",
    "from-rose-500 to-pink-500",
    "from-indigo-500 to-violet-500",
];

function avatarGradient(name: string) {
    let sum = 0;
    for (let i = 0; i < name.length; i++) sum += name.charCodeAt(i);
    return avatarGradients[sum % avatarGradients.length];
}

const statusMeta: Record<string, { label: string; badge: string; dot: string; glow: string }> = {
    new: {
        label: "New / Hot",
        badge: "bg-violet-500/15 border-violet-400/35 text-violet-200",
        dot: "bg-violet-400",
        glow: "border-violet-500/35 shadow-[0_0_35px_-12px_rgba(139,92,246,0.55)]",
    },
    contacted: {
        label: "Contacted",
        badge: "bg-cyan-500/15 border-cyan-400/35 text-cyan-200",
        dot: "bg-cyan-400",
        glow: "border-cyan-500/30 shadow-[0_0_35px_-12px_rgba(6,182,212,0.45)]",
    },
    closed: {
        label: "Closed / Won",
        badge: "bg-emerald-500/15 border-emerald-400/35 text-emerald-200",
        dot: "bg-emerald-400",
        glow: "border-emerald-500/25 shadow-[0_0_35px_-12px_rgba(16,185,129,0.35)]",
    },
};

function getStatusMeta(status: string | null) {
    return statusMeta[status || "new"] || statusMeta.new;
}

const SETUP_SQL = `create table if not exists contact_submissions (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  project_type text,
  budget text,
  message text not null,
  status text default 'new',
  notes text default '',
  created_at timestamptz default now()
);

alter table contact_submissions
  add column if not exists status text default 'new',
  add column if not exists notes text default '';

alter table contact_submissions enable row level security;

drop policy if exists "Allow public inserts" on contact_submissions;

create policy "Allow public inserts"
  on contact_submissions
  for insert
  to anon
  with check (true);`;

/* ============================================
   LOGIN SCREEN
   ============================================ */
function LoginScreen({
    checking,
    loggingIn,
    error,
    onLogin,
}: {
    checking: boolean;
    loggingIn: boolean;
    error: string;
    onLogin: (password: string) => void;
}) {
    const [password, setPassword] = useState("");
    const [showPass, setShowPass] = useState(false);

    if (checking) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-[#08080f] text-white gap-4">
                <div className="relative">
                    <div className="absolute -inset-4 rounded-full bg-violet-500/25 blur-2xl" />
                    <div className="relative w-16 h-16 rounded-2xl bg-black/80 border border-white/15 flex items-center justify-center overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/logo.png" alt="Zenvyx" className="w-14 h-14 object-contain" />
                    </div>
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-violet-500/30 border-t-violet-400 animate-spin" />
                <span className="text-xs text-zinc-500 tracking-widest uppercase">Verifying session</span>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-[#08080f] relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[620px] h-[620px] rounded-full bg-violet-600/20 blur-[140px]" />
                <div className="absolute bottom-0 -right-32 w-[420px] h-[420px] rounded-full bg-cyan-500/15 blur-[120px]" />
                <div className="absolute bottom-0 -left-32 w-[360px] h-[360px] rounded-full bg-fuchsia-600/10 blur-[120px]" />
            </div>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    onLogin(password);
                }}
                className="relative z-10 w-full max-w-md glass-strong p-8 sm:p-10 overflow-hidden"
            >
                <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-violet-600/20 blur-3xl pointer-events-none" />

                <div className="relative flex items-center gap-3.5 mb-7">
                    <div className="relative w-14 h-14 rounded-2xl bg-black/80 border border-white/15 flex items-center justify-center shadow-lg shadow-violet-500/25 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/logo.png" alt="Zenvyx" className="w-12 h-12 object-contain" />
                    </div>
                    <div>
                        <div className="text-[10px] font-mono uppercase tracking-[0.28em] text-cyan-300">
                            Control Center
                        </div>
                        <h1 className="text-2xl font-black tracking-tight text-white">Zenvyx Admin</h1>
                        <p className="text-xs text-zinc-400">Authorized personnel only</p>
                    </div>
                </div>

                <label htmlFor="admin-pass" className="block text-xs font-medium text-zinc-300 mb-2">
                    Admin Password
                </label>
                <div className="relative mb-4">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">
                        <IconLock />
                    </span>
                    <input
                        id="admin-pass"
                        type={showPass ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        required
                        autoFocus
                        className="w-full glass pl-12 pr-12 py-3.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60 focus:ring-1 focus:ring-violet-400/30 transition-all"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPass(!showPass)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors"
                        aria-label="Toggle password visibility"
                    >
                        {showPass ? <IconEyeOff /> : <IconEye />}
                    </button>
                </div>

                {error && (
                    <div className="mb-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                        {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loggingIn}
                    className="w-full btn-gradient py-3.5 text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                    {loggingIn ? (
                        <>
                            <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                            Verifying...
                        </>
                    ) : (
                        <>
                            <IconSparkles /> Unlock Control Center
                        </>
                    )}
                </button>

                <div className="mt-6 flex items-center justify-between text-xs text-zinc-500">
                    <a href="/" className="inline-flex items-center gap-2 hover:text-white transition-colors">
                        <IconArrowLeft /> Back to website
                    </a>
                    <span className="inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Secure Session
                    </span>
                </div>
            </form>
        </div>
    );
}

/* ============================================
   DIAGNOSTIC BANNER
   ============================================ */
function DiagnosticBanner({
    warning,
    error,
    diagnostics,
    mode,
}: {
    warning?: string;
    error?: string;
    diagnostics: AdminDiagnostics | null;
    mode: string;
}) {
    const [open, setOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    const hasIssue =
        Boolean(warning) ||
        Boolean(error) ||
        Boolean(diagnostics?.tableError) ||
        Boolean(diagnostics?.columnsWarning) ||
        !diagnostics?.hasUrl ||
        !diagnostics?.hasServiceKey;

    if (!hasIssue) return null;

    async function copySql() {
        try {
            await navigator.clipboard.writeText(SETUP_SQL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch { }
    }

    return (
        <div className="mb-6 rounded-3xl border border-amber-400/25 bg-amber-500/[0.07] backdrop-blur-xl overflow-hidden">
            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-400/25 flex items-center justify-center text-amber-300 shrink-0">
                        <IconAlert />
                    </div>
                    <div>
                        <div className="text-sm font-bold text-amber-200">
                            {error ? "Database Connection Issue" : "Setup / Dev Fallback Notice"}
                        </div>
                        <p className="text-xs text-amber-100/80 mt-0.5 leading-relaxed">
                            {error || warning || "Supabase setup check karo — neeche exact details aur SQL hai."}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-2 text-[10px] font-mono">
                            <span className="px-2 py-0.5 rounded-full bg-black/30 border border-white/10 text-zinc-300">
                                mode: {mode}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-black/30 border border-white/10 text-zinc-300">
                                URL: {diagnostics?.hasUrl ? "✓" : "✗"}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-black/30 border border-white/10 text-zinc-300">
                                Service Key: {diagnostics?.hasServiceKey ? "✓" : "✗"}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-black/30 border border-white/10 text-zinc-300">
                                Anon Key: {diagnostics?.hasAnonKey ? "✓" : "✗"}
                            </span>
                        </div>
                    </div>
                </div>

                <button
                    onClick={() => setOpen(!open)}
                    className="glass px-4 py-2 rounded-full text-xs font-semibold text-white hover:bg-white/10 transition-all shrink-0"
                >
                    {open ? "Hide Setup Details" : "Show Setup & SQL"}
                </button>
            </div>

            {open && (
                <div className="border-t border-amber-400/15 p-4 sm:p-5 space-y-4 bg-black/30">
                    {diagnostics?.tableError && (
                        <div className="glass p-3.5 text-xs text-rose-200 font-mono break-words">
                            <span className="text-rose-300 font-bold">Supabase Error: </span>
                            {diagnostics.tableError}
                            {diagnostics.tableCode && (
                                <span className="ml-2 text-zinc-400">(code: {diagnostics.tableCode})</span>
                            )}
                            {diagnostics.tableHint && (
                                <div className="mt-1 text-amber-200/80">Hint: {diagnostics.tableHint}</div>
                            )}
                        </div>
                    )}

                    {diagnostics?.columnsWarning && (
                        <div className="glass p-3.5 text-xs text-amber-200">
                            {diagnostics.columnsWarning}
                        </div>
                    )}

                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <div className="text-xs font-semibold text-zinc-200">
                                1. Supabase SQL Editor mein ye run kar:
                            </div>
                            <button
                                onClick={copySql}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-violet-500/20 border border-violet-400/30 text-xs text-violet-200 hover:bg-violet-500/30 transition-all"
                            >
                                {copied ? (
                                    <>
                                        <IconCheck /> Copied
                                    </>
                                ) : (
                                    <>
                                        <IconCopy /> Copy SQL
                                    </>
                                )}
                            </button>
                        </div>
                        <pre className="glass p-4 text-[11px] text-zinc-300 font-mono overflow-x-auto leading-relaxed">
                            {SETUP_SQL}
                        </pre>
                    </div>

                    <div className="text-xs text-zinc-300 space-y-1.5">
                        <div className="font-semibold text-zinc-200">2. `.env.local` mein ye hone chahiye:</div>
                        <pre className="glass p-3.5 text-[11px] font-mono text-cyan-200 overflow-x-auto">
                            {`NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
ADMIN_PASSWORD=YourStrongPassword`}
                        </pre>
                        <div className="text-[11px] text-zinc-400">
                            Vercel pe bhi ye variables add karke <b>Redeploy</b> karna zaroori hai. Local mein `.env.local` change ke baad server restart kar.
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

/* ============================================
   LEAD DRAWER / MODAL
   ============================================ */
function LeadDrawer({
    lead,
    noteDraft,
    savingNote,
    copiedId,
    onClose,
    onStatusChange,
    onNoteChange,
    onSaveNote,
    onDelete,
    onCopyEmail,
}: {
    lead: Submission;
    noteDraft: string;
    savingNote: boolean;
    copiedId: string | null;
    onClose: () => void;
    onStatusChange: (id: string, status: string) => void;
    onNoteChange: (id: string, val: string) => void;
    onSaveNote: (id: string) => void;
    onDelete: (id: string) => void;
    onCopyEmail: (id: string, email: string) => void;
}) {
    const [replyText, setReplyText] = useState("");
    const meta = getStatusMeta(lead.status);

    const templates = [
        {
            label: "Thank You",
            text: `Hi ${lead.name},\n\nThanks for reaching out to Zenvyx! Aapki project requirement humne dekh li hai.\n\nHum jaldi hi aapke idea par detail mein baat karna chahenge.\n\nBest regards,\nParth Gupta\nZenvyx — Calm Minds. Powerful Innovation.`,
        },
        {
            label: "Schedule Call",
            text: `Hi ${lead.name},\n\nThanks for contacting Zenvyx! Aapke ${lead.project_type || "project"} ke liye ek quick discovery call schedule karte hain.\n\nAapko kab convenient rahega?\n\nBest regards,\nParth Gupta\nZenvyx`,
        },
        {
            label: "Need Details",
            text: `Hi ${lead.name},\n\nThanks for reaching out! Aapke project (${lead.project_type || "requirement"}) ke baare mein thodi aur detail chahiye — goals, timeline aur references.\n\nBest regards,\nParth Gupta\nZenvyx`,
        },
    ];

    function openMailto() {
        const subject = encodeURIComponent(
            `Re: Your ${lead.project_type || "Project"} Inquiry — Zenvyx`
        );
        const finalBody = replyText.trim()
            ? `${replyText}\n\n---\nOriginal Message from ${lead.name} (${lead.email}):\n${lead.message}`
            : templates[0].text;
        const body = encodeURIComponent(finalBody);
        window.location.href = `mailto:${lead.email}?subject=${subject}&body=${body}`;
    }

    return (
        <div className="fixed inset-0 z-[100] flex justify-end">
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={onClose}
            />

            <aside className="relative w-full sm:max-w-xl h-full bg-[#0a0a14]/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl overflow-y-auto">
                <div className="sticky top-0 z-10 glass-strong border-b border-white/10 px-5 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                        <div
                            className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${avatarGradient(
                                lead.name
                            )} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-lg`}
                        >
                            {initials(lead.name)}
                        </div>
                        <div className="min-w-0">
                            <h2 className="text-base font-bold text-white truncate">{lead.name}</h2>
                            <p className="text-xs text-zinc-400 truncate">{lead.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-9 h-9 rounded-xl glass flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/10 transition-all shrink-0"
                        aria-label="Close"
                    >
                        <IconX />
                    </button>
                </div>

                <div className="p-5 space-y-5">
                    {/* Status + time */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <span
                            className={`inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-full border font-semibold ${meta.badge}`}
                        >
                            <span className={`w-2 h-2 rounded-full ${meta.dot}`} />
                            {meta.label}
                        </span>
                        <span className="text-xs text-zinc-400">{formatDate(lead.created_at)}</span>
                    </div>

                    {/* Meta grid */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="glass p-3.5">
                            <div className="text-[10px] uppercase tracking-wider text-zinc-500">Project Type</div>
                            <div className="text-sm font-semibold text-white mt-1">
                                {lead.project_type || "Not specified"}
                            </div>
                        </div>
                        <div className="glass p-3.5">
                            <div className="text-[10px] uppercase tracking-wider text-zinc-500">Budget</div>
                            <div className="text-sm font-semibold text-emerald-300 mt-1">
                                {lead.budget || "Not specified"}
                            </div>
                        </div>
                    </div>

                    {/* Message */}
                    <div>
                        <div className="text-xs font-semibold text-zinc-300 mb-2">Message</div>
                        <div className="glass p-4 text-sm text-zinc-200 whitespace-pre-wrap leading-relaxed">
                            {lead.message}
                        </div>
                    </div>

                    {/* Pipeline */}
                    <div>
                        <div className="text-xs font-semibold text-zinc-300 mb-2">Update Status</div>
                        <div className="grid grid-cols-3 gap-2">
                            {(["new", "contacted", "closed"] as const).map((st) => {
                                const m = statusMeta[st];
                                const active = (lead.status || "new") === st;
                                return (
                                    <button
                                        key={st}
                                        onClick={() => onStatusChange(lead.id, st)}
                                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all ${active
                                                ? "bg-gradient-to-r from-violet-500 to-cyan-400 text-white border-transparent shadow-lg shadow-violet-500/25"
                                                : "glass text-zinc-300 hover:text-white hover:bg-white/10"
                                            }`}
                                    >
                                        {m.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Notes */}
                    <div>
                        <div className="text-xs font-semibold text-zinc-300 mb-2">
                            Internal Notes <span className="text-zinc-500 font-normal">(sirf admin dikhega)</span>
                        </div>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={noteDraft}
                                onChange={(e) => onNoteChange(lead.id, e.target.value)}
                                placeholder="Call kiya, budget discuss hua, follow-up Monday..."
                                className="flex-1 glass px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60"
                            />
                            <button
                                onClick={() => onSaveNote(lead.id)}
                                disabled={savingNote}
                                className="btn-gradient !py-2.5 !px-4 text-xs disabled:opacity-60"
                            >
                                {savingNote ? "Saving..." : "Save Note"}
                            </button>
                        </div>
                    </div>

                    {/* Reply composer */}
                    <div>
                        <div className="text-xs font-semibold text-zinc-300 mb-2">Reply Composer</div>
                        <div className="flex flex-wrap gap-1.5 mb-2">
                            {templates.map((t) => (
                                <button
                                    key={t.label}
                                    onClick={() => setReplyText(t.text)}
                                    className="text-[10px] px-2.5 py-1.5 rounded-full glass text-zinc-300 hover:text-white hover:bg-white/10 transition-all"
                                >
                                    {t.label}
                                </button>
                            ))}
                        </div>
                        <textarea
                            rows={6}
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Apna reply likh ya upar template select kar..."
                            className="w-full glass px-4 py-3 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60 resize-none leading-relaxed"
                        />
                        <div className="flex flex-wrap gap-2 mt-3">
                            <button
                                onClick={openMailto}
                                className="btn-gradient !py-2.5 !px-5 text-xs inline-flex items-center gap-2"
                            >
                                <IconMail /> Open in Mail App
                            </button>
                            <button
                                onClick={() => onCopyEmail(lead.id, lead.email)}
                                className="glass px-4 py-2.5 rounded-full text-xs text-zinc-300 hover:text-white hover:bg-white/10 transition-all inline-flex items-center gap-1.5"
                            >
                                {copiedId === lead.id ? (
                                    <>
                                        <IconCheck /> Copied Email
                                    </>
                                ) : (
                                    <>
                                        <IconCopy /> Copy Email
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Danger zone */}
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                        <span className="text-[11px] text-zinc-500">Lead ID: {lead.id}</span>
                        <button
                            onClick={() => onDelete(lead.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-rose-500/15 border border-rose-400/30 text-xs font-semibold text-rose-300 hover:bg-rose-500/25 transition-all"
                        >
                            <IconTrash /> Delete Lead
                        </button>
                    </div>
                </div>
            </aside>
        </div>
    );
}

/* ============================================
   MAIN ADMIN PAGE
   ============================================ */
export default function AdminPage() {
    const [checking, setChecking] = useState(true);
    const [loggedIn, setLoggedIn] = useState(false);
    const [loginError, setLoginError] = useState("");
    const [loggingIn, setLoggingIn] = useState(false);

    const [loading, setLoading] = useState(false);
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [loadError, setLoadError] = useState("");
    const [warning, setWarning] = useState("");
    const [mode, setMode] = useState("unconfigured");
    const [diagnostics, setDiagnostics] = useState<AdminDiagnostics | null>(null);
    const [lastSynced, setLastSynced] = useState<Date | null>(null);

    const [view, setView] = useState<"grid" | "kanban">("grid");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [typeFilter, setTypeFilter] = useState("all");
    const [budgetFilter, setBudgetFilter] = useState("all");
    const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
    const [savingNoteId, setSavingNoteId] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const loadOverview = useCallback(async () => {
        setLoading(true);
        setLoadError("");
        try {
            const res = await getAdminOverview();
            if (res.error === "Unauthorized") {
                setLoggedIn(false);
                return;
            }
            if (res.data) {
                setSubmissions(res.data);
                const drafts: Record<string, string> = {};
                res.data.forEach((s) => {
                    drafts[s.id] = s.notes || "";
                });
                setNoteDrafts(drafts);
            }
            setMode(res.mode);
            setDiagnostics(res.diagnostics);
            setWarning(res.warning || "");
            if (!res.ok) {
                setLoadError(res.error || "Data load nahi hua");
            }
            setLastSynced(new Date());
        } catch (err) {
            setLoadError(err instanceof Error ? err.message : "Unexpected error");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        (async () => {
            const ok = await isAdminLoggedIn();
            setLoggedIn(ok);
            setChecking(false);
            if (ok) loadOverview();
        })();
    }, [loadOverview]);

    async function handleLogin(password: string) {
        setLoggingIn(true);
        setLoginError("");
        const res = await loginAdmin(password);
        if (res.ok) {
            setLoggedIn(true);
            loadOverview();
        } else {
            setLoginError(res.error || "Login failed");
        }
        setLoggingIn(false);
    }

    async function handleLogout() {
        await logoutAdmin();
        setLoggedIn(false);
        setSubmissions([]);
        setSelectedId(null);
    }

    async function handleStatusChange(id: string, status: string) {
        setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
        const res = await updateSubmission(id, { status });
        if (!res.ok) {
            setWarning(res.error || "Status update failed");
            loadOverview();
        }
    }

    async function handleSaveNote(id: string) {
        setSavingNoteId(id);
        const note = noteDrafts[id] || "";
        const res = await updateSubmission(id, { notes: note });
        if (res.ok) {
            setSubmissions((prev) => prev.map((s) => (s.id === id ? { ...s, notes: note } : s)));
            setWarning("");
        } else {
            setWarning(res.error || "Note save failed — check SQL columns setup");
        }
        setSavingNoteId(null);
    }

    async function handleDelete(id: string) {
        if (!confirm("Pakka delete karna hai? Ye wapas nahi aayega.")) return;
        const res = await deleteSubmission(id);
        if (res.ok) {
            setSubmissions((prev) => prev.filter((s) => s.id !== id));
            if (selectedId === id) setSelectedId(null);
        } else {
            setWarning(res.error || "Delete failed");
        }
    }

    async function copyEmail(id: string, email: string) {
        try {
            await navigator.clipboard.writeText(email);
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 1500);
        } catch { }
    }

    const stats = useMemo(() => {
        const total = submissions.length;
        const newCount = submissions.filter((s) => !s.status || s.status === "new").length;
        const contacted = submissions.filter((s) => s.status === "contacted").length;
        const closed = submissions.filter((s) => s.status === "closed").length;
        const pct = (n: number) => (total ? Math.round((n / total) * 100) : 0);
        return { total, newCount, contacted, closed, pct };
    }, [submissions]);

    const uniqueTypes = useMemo(() => {
        const set = new Set<string>();
        submissions.forEach((s) => s.project_type && set.add(s.project_type));
        return Array.from(set);
    }, [submissions]);

    const uniqueBudgets = useMemo(() => {
        const set = new Set<string>();
        submissions.forEach((s) => s.budget && set.add(s.budget));
        return Array.from(set);
    }, [submissions]);

    const filtered = useMemo(() => {
        const list = submissions.filter((s) => {
            const haystack = [s.name, s.email, s.message, s.project_type, s.budget, s.notes]
                .filter(Boolean)
                .join(" ")
                .toLowerCase();
            const matchesSearch = !search.trim() || haystack.includes(search.toLowerCase());
            const matchesStatus =
                statusFilter === "all" ||
                (statusFilter === "new"
                    ? !s.status || s.status === "new"
                    : s.status === statusFilter);
            const matchesType = typeFilter === "all" || (s.project_type || "") === typeFilter;
            const matchesBudget = budgetFilter === "all" || (s.budget || "") === budgetFilter;
            return matchesSearch && matchesStatus && matchesType && matchesBudget;
        });

        return [...list].sort((a, b) => {
            const ta = new Date(a.created_at).getTime();
            const tb = new Date(b.created_at).getTime();
            return sortOrder === "newest" ? tb - ta : ta - tb;
        });
    }, [submissions, search, statusFilter, typeFilter, budgetFilter, sortOrder]);

    const selectedLead = useMemo(
        () => submissions.find((s) => s.id === selectedId) || null,
        [submissions, selectedId]
    );

    function exportCsv() {
        const headers = [
            "ID",
            "Name",
            "Email",
            "Project Type",
            "Budget",
            "Status",
            "Notes",
            "Message",
            "Created At",
        ];
        const escapeCell = (val: string | null | undefined) => {
            const s = String(val || "").replace(/"/g, '""');
            return `"${s}"`;
        };
        const rows = filtered.map((s) =>
            [
                s.id,
                s.name,
                s.email,
                s.project_type || "",
                s.budget || "",
                s.status || "new",
                s.notes || "",
                s.message,
                s.created_at,
            ]
                .map(escapeCell)
                .join(",")
        );
        const csv = [headers.join(","), ...rows].join("\n");
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `zenvyx-leads-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    }

    if (!loggedIn) {
        return (
            <LoginScreen
                checking={checking}
                loggingIn={loggingIn}
                error={loginError}
                onLogin={handleLogin}
            />
        );
    }

    const kanbanCols = [
        { key: "new", label: "New / Hot", dot: "bg-violet-400", border: "border-violet-500/25" },
        { key: "contacted", label: "Contacted", dot: "bg-cyan-400", border: "border-cyan-500/25" },
        { key: "closed", label: "Closed / Won", dot: "bg-emerald-400", border: "border-emerald-500/25" },
    ];

    return (
        <div className="min-h-screen bg-[#08080f] text-zinc-100 relative overflow-x-hidden">
            {/* Ambient background */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
                <div className="absolute -top-40 left-1/3 w-[700px] h-[700px] rounded-full bg-violet-600/15 blur-[150px]" />
                <div className="absolute top-1/2 -right-40 w-[520px] h-[520px] rounded-full bg-cyan-500/10 blur-[140px]" />
                <div className="absolute bottom-0 -left-40 w-[520px] h-[520px] rounded-full bg-fuchsia-600/10 blur-[140px]" />
            </div>

            {/* ================= TOP BAR ================= */}
            <header className="sticky top-0 z-40 px-4 sm:px-6 pt-4">
                <div className="max-w-7xl mx-auto glass-strong px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-10 h-10 rounded-xl bg-black/80 border border-white/15 flex items-center justify-center overflow-hidden shrink-0 shadow-lg shadow-violet-500/20">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/logo.png" alt="Zenvyx" className="w-9 h-9 object-contain" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-sm font-bold text-white leading-none truncate">
                                Zenvyx <span className="text-gradient">Control Center</span>
                            </div>
                            <div className="text-[10px] text-zinc-400 mt-1 flex items-center gap-2">
                                <span className="inline-flex items-center gap-1.5">
                                    <span
                                        className={`w-1.5 h-1.5 rounded-full ${mode === "supabase"
                                                ? "bg-emerald-400"
                                                : mode === "memory-dev"
                                                    ? "bg-amber-400"
                                                    : "bg-rose-400"
                                            }`}
                                    />
                                    {mode === "supabase"
                                        ? "Supabase Live"
                                        : mode === "memory-dev"
                                            ? "Dev Memory Mode"
                                            : "Unconfigured"}
                                </span>
                                {lastSynced && (
                                    <span className="hidden sm:inline text-zinc-500">
                                        · Synced {lastSynced.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <a
                            href="/"
                            className="hidden md:inline-flex glass px-3.5 py-2 rounded-full text-xs text-zinc-300 hover:text-white hover:bg-white/10 transition-all items-center gap-1.5"
                        >
                            <IconArrowLeft /> Website
                        </a>
                        <button
                            onClick={exportCsv}
                            className="hidden sm:inline-flex glass px-3.5 py-2 rounded-full text-xs text-zinc-300 hover:text-white hover:bg-white/10 transition-all items-center gap-1.5"
                        >
                            <IconDownload /> CSV
                        </button>
                        <button
                            onClick={loadOverview}
                            disabled={loading}
                            className="glass px-3.5 py-2 rounded-full text-xs text-zinc-300 hover:text-white hover:bg-white/10 transition-all inline-flex items-center gap-1.5 disabled:opacity-50"
                        >
                            <span className={loading ? "animate-spin" : ""}>
                                <IconRefresh />
                            </span>
                            <span className="hidden sm:inline">Refresh</span>
                        </button>
                        <button
                            onClick={handleLogout}
                            className="px-3.5 py-2 rounded-full text-xs font-semibold bg-rose-500/15 border border-rose-400/30 text-rose-300 hover:bg-rose-500/25 transition-all"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* ================= MAIN ================= */}
            <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">
                {/* Hero heading */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div>
                        <div className="inline-flex items-center gap-2 glass-pill px-3 py-1 text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-300 mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                            Lead Intelligence
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                            Inbox & <span className="text-gradient-multi">Pipeline</span>
                        </h1>
                        <p className="text-sm text-zinc-400 mt-1.5">
                            Form se aayi saari inquiries yahan manage karo — status update, notes aur direct reply.
                        </p>
                    </div>

                    {/* Live mini pill */}
                    <div className="glass px-4 py-2.5 rounded-2xl flex items-center gap-3 shrink-0">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        <div className="text-xs">
                            <span className="font-bold text-white">{stats.newCount}</span>{" "}
                            <span className="text-zinc-400">new leads waiting</span>
                        </div>
                    </div>
                </div>

                {/* Diagnostics / Error */}
                <DiagnosticBanner
                    warning={warning}
                    error={loadError}
                    diagnostics={diagnostics}
                    mode={mode}
                />

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
                    <div className="glass-strong p-5 relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-violet-500/15 blur-2xl" />
                        <div className="text-[11px] uppercase tracking-wider text-zinc-400">Total Leads</div>
                        <div className="text-3xl font-black mt-1 text-white">{stats.total}</div>
                        <div className="h-1.5 rounded-full bg-white/10 mt-4 overflow-hidden">
                            <div className="h-full w-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                        </div>
                    </div>

                    <div className="glass-strong p-5 relative overflow-hidden border-violet-500/25">
                        <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-violet-500/25 blur-2xl" />
                        <div className="text-[11px] uppercase tracking-wider text-violet-300">New / Hot</div>
                        <div className="text-3xl font-black mt-1 text-gradient">{stats.newCount}</div>
                        <div className="h-1.5 rounded-full bg-white/10 mt-4 overflow-hidden">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400 transition-all"
                                style={{ width: `${stats.pct(stats.newCount)}%` }}
                            />
                        </div>
                    </div>

                    <div className="glass-strong p-5 relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-cyan-500/15 blur-2xl" />
                        <div className="text-[11px] uppercase tracking-wider text-cyan-300">Contacted</div>
                        <div className="text-3xl font-black mt-1 text-cyan-300">{stats.contacted}</div>
                        <div className="h-1.5 rounded-full bg-white/10 mt-4 overflow-hidden">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 transition-all"
                                style={{ width: `${stats.pct(stats.contacted)}%` }}
                            />
                        </div>
                    </div>

                    <div className="glass-strong p-5 relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-emerald-500/15 blur-2xl" />
                        <div className="text-[11px] uppercase tracking-wider text-emerald-300">Closed / Won</div>
                        <div className="text-3xl font-black mt-1 text-emerald-300">{stats.closed}</div>
                        <div className="h-1.5 rounded-full bg-white/10 mt-4 overflow-hidden">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 transition-all"
                                style={{ width: `${stats.pct(stats.closed)}%` }}
                            />
                        </div>
                    </div>
                </div>

                {/* Filter Bar */}
                <div className="glass-strong p-4 mb-7 space-y-4">
                    <div className="flex flex-col lg:flex-row gap-3">
                        <div className="relative flex-1">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                                <IconSearch />
                            </span>
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search by name, email, message, project, notes..."
                                className="w-full glass pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60"
                            />
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <select
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                                className="glass px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-violet-400/60"
                            >
                                <option value="all">All Project Types</option>
                                {uniqueTypes.map((t) => (
                                    <option key={t} value={t}>
                                        {t}
                                    </option>
                                ))}
                            </select>

                            <select
                                value={budgetFilter}
                                onChange={(e) => setBudgetFilter(e.target.value)}
                                className="glass px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-violet-400/60"
                            >
                                <option value="all">All Budgets</option>
                                {uniqueBudgets.map((b) => (
                                    <option key={b} value={b}>
                                        {b}
                                    </option>
                                ))}
                            </select>

                            <select
                                value={sortOrder}
                                onChange={(e) => setSortOrder(e.target.value as "newest" | "oldest")}
                                className="glass px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-violet-400/60"
                            >
                                <option value="newest">Newest First</option>
                                <option value="oldest">Oldest First</option>
                            </select>

                            {/* View toggle */}
                            <div className="glass p-1 rounded-full flex items-center gap-1">
                                <button
                                    onClick={() => setView("grid")}
                                    className={`px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${view === "grid"
                                            ? "bg-gradient-to-r from-violet-500 to-cyan-400 text-white"
                                            : "text-zinc-400 hover:text-white"
                                        }`}
                                >
                                    <IconGrid /> <span className="hidden sm:inline">Grid</span>
                                </button>
                                <button
                                    onClick={() => setView("kanban")}
                                    className={`px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-all ${view === "kanban"
                                            ? "bg-gradient-to-r from-violet-500 to-cyan-400 text-white"
                                            : "text-zinc-400 hover:text-white"
                                        }`}
                                >
                                    <IconKanban /> <span className="hidden sm:inline">Kanban</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Status segmented pills */}
                    <div className="flex flex-wrap items-center gap-2">
                        {[
                            { key: "all", label: `All (${stats.total})` },
                            { key: "new", label: `New (${stats.newCount})` },
                            { key: "contacted", label: `Contacted (${stats.contacted})` },
                            { key: "closed", label: `Closed (${stats.closed})` },
                        ].map((opt) => (
                            <button
                                key={opt.key}
                                onClick={() => setStatusFilter(opt.key)}
                                className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all ${statusFilter === opt.key
                                        ? "bg-gradient-to-r from-violet-500 to-cyan-400 text-white border-transparent shadow-lg shadow-violet-500/20"
                                        : "glass text-zinc-400 hover:text-white hover:bg-white/10"
                                    }`}
                            >
                                {opt.label}
                            </button>
                        ))}

                        {(search || statusFilter !== "all" || typeFilter !== "all" || budgetFilter !== "all") && (
                            <button
                                onClick={() => {
                                    setSearch("");
                                    setStatusFilter("all");
                                    setTypeFilter("all");
                                    setBudgetFilter("all");
                                }}
                                className="text-xs text-rose-300 hover:text-rose-200 underline underline-offset-2 ml-1"
                            >
                                Clear filters
                            </button>
                        )}
                    </div>
                </div>

                {/* Loading */}
                {loading && submissions.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-20 gap-3 text-zinc-400 text-sm">
                        <div className="w-9 h-9 rounded-full border-2 border-violet-500/30 border-t-violet-400 animate-spin" />
                        Loading leads...
                    </div>
                )}

                {/* Empty */}
                {!loading && filtered.length === 0 && (
                    <div className="glass-strong p-14 text-center">
                        <div className="w-16 h-16 mx-auto rounded-2xl bg-violet-500/15 border border-violet-500/25 flex items-center justify-center text-violet-300 mb-4">
                            <IconMail />
                        </div>
                        <h3 className="text-lg font-bold text-white mb-1">
                            {submissions.length === 0 ? "Abhi tak koi lead nahi aayi" : "Filter se kuch match nahi hua"}
                        </h3>
                        <p className="text-sm text-zinc-400 max-w-md mx-auto">
                            {submissions.length === 0
                                ? "Jaise hi koi visitor website ka contact form fill karega, wo yahan turant dikhega."
                                : "Search ya filters change karke try kar."}
                        </p>
                    </div>
                )}

                {/* ================= GRID VIEW ================= */}
                {!loading && filtered.length > 0 && view === "grid" && (
                    <div className="grid md:grid-cols-2 gap-5">
                        {filtered.map((s) => {
                            const st = s.status || "new";
                            const meta = getStatusMeta(st);
                            return (
                                <div
                                    key={s.id}
                                    className={`glass-glow p-5 flex flex-col relative overflow-hidden group ${meta.glow}`}
                                >
                                    {/* Top */}
                                    <div className="flex items-start justify-between gap-3 mb-3">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div
                                                className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${avatarGradient(
                                                    s.name
                                                )} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-lg`}
                                            >
                                                {initials(s.name)}
                                            </div>
                                            <div className="min-w-0">
                                                <h3 className="text-base font-bold text-white truncate">{s.name}</h3>
                                                <div className="text-xs text-zinc-400 truncate">{s.email}</div>
                                            </div>
                                        </div>

                                        <span
                                            className={`inline-flex items-center gap-1.5 text-[10px] px-2.5 py-1 rounded-full border font-semibold shrink-0 ${meta.badge}`}
                                        >
                                            <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} />
                                            {meta.label}
                                        </span>
                                    </div>

                                    {/* Meta pills */}
                                    <div className="flex flex-wrap items-center gap-2 mb-3">
                                        {s.project_type && (
                                            <span className="text-[11px] px-2.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-200">
                                                {s.project_type}
                                            </span>
                                        )}
                                        {s.budget && (
                                            <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-200">
                                                {s.budget}
                                            </span>
                                        )}
                                        <span className="text-[11px] text-zinc-500 ml-auto">{relativeTime(s.created_at)}</span>
                                    </div>

                                    {/* Message */}
                                    <p className="text-sm text-zinc-300 leading-relaxed line-clamp-3 mb-3">
                                        {s.message}
                                    </p>

                                    {s.notes && (
                                        <div className="text-[11px] text-amber-200/90 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2 mb-3 truncate">
                                            📝 {s.notes}
                                        </div>
                                    )}

                                    {/* Quick status + actions */}
                                    <div className="mt-auto pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex items-center gap-1">
                                            {(["new", "contacted", "closed"] as const).map((stKey) => (
                                                <button
                                                    key={stKey}
                                                    onClick={() => handleStatusChange(s.id, stKey)}
                                                    className={`w-2.5 h-2.5 rounded-full transition-all ${st === stKey
                                                            ? `${statusMeta[stKey].dot} scale-125 ring-2 ring-white/30`
                                                            : "bg-white/15 hover:bg-white/40"
                                                        }`}
                                                    title={`Mark ${statusMeta[stKey].label}`}
                                                />
                                            ))}
                                            <span className="text-[10px] text-zinc-500 ml-1.5">Status</span>
                                        </div>

                                        <div className="flex items-center gap-1.5">
                                            <button
                                                onClick={() => setSelectedId(s.id)}
                                                className="btn-gradient !py-1.5 !px-3.5 text-[11px] inline-flex items-center gap-1.5"
                                            >
                                                Open
                                            </button>
                                            <button
                                                onClick={() => copyEmail(s.id, s.email)}
                                                className="w-8 h-8 rounded-full glass flex items-center justify-center text-zinc-300 hover:text-white hover:bg-white/10 transition-all"
                                                title="Copy email"
                                            >
                                                {copiedId === s.id ? <IconCheck /> : <IconCopy />}
                                            </button>
                                            <button
                                                onClick={() => handleDelete(s.id)}
                                                className="w-8 h-8 rounded-full bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-300 hover:bg-rose-500/20 transition-all"
                                                title="Delete"
                                            >
                                                <IconTrash />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* ================= KANBAN VIEW ================= */}
                {!loading && filtered.length > 0 && view === "kanban" && (
                    <div className="overflow-x-auto pb-4">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 min-w-[900px] md:min-w-0">
                            {kanbanCols.map((col) => {
                                const colLeads = filtered.filter(
                                    (s) => (s.status || "new") === col.key
                                );
                                return (
                                    <div
                                        key={col.key}
                                        onDragOver={(e) => e.preventDefault()}
                                        onDrop={(e) => {
                                            e.preventDefault();
                                            const id = e.dataTransfer.getData("text/plain");
                                            if (id) handleStatusChange(id, col.key);
                                        }}
                                        className={`rounded-3xl border ${col.border} bg-white/[0.025] backdrop-blur-xl p-4 min-h-[420px] flex flex-col`}
                                    >
                                        <div className="flex items-center justify-between mb-4 px-1">
                                            <div className="flex items-center gap-2">
                                                <span className={`w-2.5 h-2.5 rounded-full ${col.dot}`} />
                                                <span className="text-sm font-bold text-white">{col.label}</span>
                                            </div>
                                            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-white/10 text-zinc-300">
                                                {colLeads.length}
                                            </span>
                                        </div>

                                        <div className="space-y-3 flex-1">
                                            {colLeads.length === 0 && (
                                                <div className="text-center text-xs text-zinc-600 py-10 border border-dashed border-white/10 rounded-2xl">
                                                    Drag karke yahan drop kar
                                                </div>
                                            )}

                                            {colLeads.map((s) => (
                                                <div
                                                    key={s.id}
                                                    draggable
                                                    onDragStart={(e) => {
                                                        e.dataTransfer.setData("text/plain", s.id);
                                                        e.dataTransfer.effectAllowed = "move";
                                                    }}
                                                    onClick={() => setSelectedId(s.id)}
                                                    className="glass p-4 cursor-grab active:cursor-grabbing hover:bg-white/[0.08] transition-all group"
                                                >
                                                    <div className="flex items-center gap-2.5 mb-2">
                                                        <div
                                                            className={`w-8 h-8 rounded-xl bg-gradient-to-br ${avatarGradient(
                                                                s.name
                                                            )} flex items-center justify-center text-white font-bold text-[11px] shrink-0`}
                                                        >
                                                            {initials(s.name)}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <div className="text-xs font-bold text-white truncate">{s.name}</div>
                                                            <div className="text-[10px] text-zinc-500 truncate">{s.email}</div>
                                                        </div>
                                                    </div>
                                                    <p className="text-[11px] text-zinc-400 line-clamp-2 mb-2.5">
                                                        {s.message}
                                                    </p>
                                                    <div className="flex items-center justify-between text-[10px]">
                                                        <span className="text-zinc-500">{relativeTime(s.created_at)}</span>
                                                        {s.budget && (
                                                            <span className="text-emerald-300 font-medium">{s.budget}</span>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </main>

            {/* Drawer */}
            {selectedLead && (
                <LeadDrawer
                    lead={selectedLead}
                    noteDraft={noteDrafts[selectedLead.id] ?? ""}
                    savingNote={savingNoteId === selectedLead.id}
                    copiedId={copiedId}
                    onClose={() => setSelectedId(null)}
                    onStatusChange={handleStatusChange}
                    onNoteChange={(id, val) => setNoteDrafts((p) => ({ ...p, [id]: val }))}
                    onSaveNote={handleSaveNote}
                    onDelete={handleDelete}
                    onCopyEmail={copyEmail}
                />
            )}
        </div>
    );
}