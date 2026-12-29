"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
    deleteSubmission,
    getSubmissions,
    isAdminLoggedIn,
    loginAdmin,
    logoutAdmin,
    updateSubmission,
    type Submission,
} from "./actions";

/* ============ ICONS ============ */
const IconLock = () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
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

/* ============ HELPERS ============ */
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

function statusStyle(status: string | null) {
    switch (status) {
        case "contacted":
            return "bg-cyan-500/15 border-cyan-400/30 text-cyan-300";
        case "closed":
            return "bg-zinc-500/15 border-zinc-400/30 text-zinc-400";
        default:
            return "bg-violet-500/15 border-violet-400/30 text-violet-300";
    }
}

/* ============ MAIN PAGE ============ */
export default function AdminPage() {
    const [checking, setChecking] = useState(true);
    const [loggedIn, setLoggedIn] = useState(false);
    const [password, setPassword] = useState("");
    const [loginError, setLoginError] = useState("");
    const [loggingIn, setLoggingIn] = useState(false);

    const [loading, setLoading] = useState(false);
    const [submissions, setSubmissions] = useState<Submission[]>([]);
    const [loadError, setLoadError] = useState("");

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [typeFilter, setTypeFilter] = useState("all");
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
    const [savingNoteId, setSavingNoteId] = useState<string | null>(null);

    const loadSubmissions = useCallback(async () => {
        setLoading(true);
        setLoadError("");
        const res = await getSubmissions();
        if (res.ok && res.data) {
            setSubmissions(res.data);
            const drafts: Record<string, string> = {};
            res.data.forEach((s) => (drafts[s.id] = s.notes || ""));
            setNoteDrafts(drafts);
        } else {
            setLoadError(res.error || "Data load nahi hua");
            if (res.error === "Unauthorized") {
                setLoggedIn(false);
            }
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        (async () => {
            const ok = await isAdminLoggedIn();
            setLoggedIn(ok);
            setChecking(false);
            if (ok) loadSubmissions();
        })();
    }, [loadSubmissions]);

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setLoggingIn(true);
        setLoginError("");
        const res = await loginAdmin(password);
        if (res.ok) {
            setLoggedIn(true);
            setPassword("");
            loadSubmissions();
        } else {
            setLoginError(res.error || "Login failed");
        }
        setLoggingIn(false);
    }

    async function handleLogout() {
        await logoutAdmin();
        setLoggedIn(false);
        setSubmissions([]);
    }

    async function handleStatusChange(id: string, status: string) {
        setSubmissions((prev) =>
            prev.map((s) => (s.id === id ? { ...s, status } : s))
        );
        await updateSubmission(id, { status });
    }

    async function handleSaveNote(id: string) {
        setSavingNoteId(id);
        const note = noteDrafts[id] || "";
        const res = await updateSubmission(id, { notes: note });
        if (res.ok) {
            setSubmissions((prev) =>
                prev.map((s) => (s.id === id ? { ...s, notes: note } : s))
            );
        }
        setSavingNoteId(null);
    }

    async function handleDelete(id: string) {
        if (!confirm("Pakka delete karna hai? Ye wapas nahi aayega.")) return;
        const res = await deleteSubmission(id);
        if (res.ok) {
            setSubmissions((prev) => prev.filter((s) => s.id !== id));
        }
    }

    async function copyEmail(id: string, email: string) {
        try {
            await navigator.clipboard.writeText(email);
            setCopiedId(id);
            setTimeout(() => setCopiedId(null), 1500);
        } catch { }
    }

    function replyMailto(s: Submission) {
        const subject = encodeURIComponent(`Re: Your ${s.project_type || "Project"} Inquiry — Zenvyx`);
        const body = encodeURIComponent(
            `Hi ${s.name},\n\nThanks for reaching out to Zenvyx!\n\nAapki requirement humne dekh li hai:\n• Project Type: ${s.project_type || "-"}\n• Budget: ${s.budget || "-"}\n\nHumein aapke project ke baare mein aur detail chahiye...\n\nBest regards,\nParth Gupta\nZenvyx — Calm Minds. Powerful Innovation.\ncontact.zenvyx@gmail.com`
        );
        window.location.href = `mailto:${s.email}?subject=${subject}&body=${body}`;
    }

    const stats = useMemo(() => {
        const total = submissions.length;
        const newCount = submissions.filter((s) => !s.status || s.status === "new").length;
        const contacted = submissions.filter((s) => s.status === "contacted").length;
        const closed = submissions.filter((s) => s.status === "closed").length;
        return { total, newCount, contacted, closed };
    }, [submissions]);

    const filtered = useMemo(() => {
        return submissions.filter((s) => {
            const matchesSearch =
                !search.trim() ||
                [s.name, s.email, s.message, s.project_type, s.budget, s.notes]
                    .filter(Boolean)
                    .join(" ")
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === "all" ||
                (statusFilter === "new" ? (!s.status || s.status === "new") : s.status === statusFilter);

            const matchesType =
                typeFilter === "all" || (s.project_type || "") === typeFilter;

            return matchesSearch && matchesStatus && matchesType;
        });
    }, [submissions, search, statusFilter, typeFilter]);

    const uniqueTypes = useMemo(() => {
        const set = new Set<string>();
        submissions.forEach((s) => {
            if (s.project_type) set.add(s.project_type);
        });
        return Array.from(set);
    }, [submissions]);

    /* ============ CHECKING ============ */
    if (checking) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#08080f] text-white">
                <div className="w-10 h-10 rounded-full border-2 border-violet-500/30 border-t-violet-400 animate-spin" />
            </div>
        );
    }

    /* ============ LOGIN SCREEN ============ */
    if (!loggedIn) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4 bg-[#08080f] relative overflow-hidden">
                <div className="pointer-events-none absolute inset-0">
                    <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-violet-600/20 blur-[140px]" />
                    <div className="absolute bottom-0 -right-32 w-[400px] h-[400px] rounded-full bg-cyan-500/15 blur-[120px]" />
                </div>

                <form
                    onSubmit={handleLogin}
                    className="relative z-10 w-full max-w-md glass-strong p-8 sm:p-10"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-violet-500/30">
                            <IconLock />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-white">Zenvyx Admin</h1>
                            <p className="text-xs text-zinc-400">Restricted Access · Team Only</p>
                        </div>
                    </div>

                    <label htmlFor="admin-pass" className="block text-xs font-medium text-zinc-300 mb-2">
                        Admin Password
                    </label>
                    <input
                        id="admin-pass"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        required
                        autoFocus
                        className="w-full glass px-4 py-3.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60 focus:ring-1 focus:ring-violet-400/30 transition-all mb-4"
                    />

                    {loginError && (
                        <p className="text-xs text-rose-300 mb-4">{loginError}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loggingIn}
                        className="w-full btn-gradient py-3.5 text-sm disabled:opacity-60"
                    >
                        {loggingIn ? "Verifying..." : "Unlock Admin Panel"}
                    </button>

                    <a
                        href="/"
                        className="mt-5 inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-white transition-colors"
                    >
                        <IconArrowLeft /> Back to Zenvyx website
                    </a>
                </form>
            </div>
        );
    }

    /* ============ ADMIN DASHBOARD ============ */
    return (
        <div className="min-h-screen bg-[#08080f] text-zinc-100 relative">
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <div className="absolute -top-40 left-1/3 w-[650px] h-[650px] rounded-full bg-violet-600/10 blur-[150px]" />
                <div className="absolute bottom-0 -right-40 w-[450px] h-[450px] rounded-full bg-cyan-500/10 blur-[140px]" />
            </div>

            {/* Top Bar */}
            <header className="sticky top-0 z-40 glass-strong border-b border-white/10 px-4 sm:px-6 py-3">
                <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center font-black text-white">
                            Z
                        </div>
                        <div>
                            <div className="text-sm font-bold leading-none text-white">Zenvyx Admin</div>
                            <div className="text-[10px] text-zinc-400 mt-0.5">Lead Management Dashboard</div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <a
                            href="/"
                            className="hidden sm:inline-flex glass px-3.5 py-2 rounded-full text-xs text-zinc-300 hover:text-white hover:bg-white/10 transition-all items-center gap-1.5"
                        >
                            <IconArrowLeft /> Website
                        </a>
                        <button
                            onClick={loadSubmissions}
                            disabled={loading}
                            className="glass px-3.5 py-2 rounded-full text-xs text-zinc-300 hover:text-white hover:bg-white/10 transition-all inline-flex items-center gap-1.5 disabled:opacity-50"
                        >
                            <IconRefresh /> Refresh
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

            <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">
                {/* Stats Row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <div className="glass-strong p-5">
                        <div className="text-[11px] uppercase tracking-wider text-zinc-400">Total Leads</div>
                        <div className="text-3xl font-black mt-1 text-white">{stats.total}</div>
                    </div>
                    <div className="glass-strong p-5 border-violet-500/20">
                        <div className="text-[11px] uppercase tracking-wider text-violet-300">New / Unread</div>
                        <div className="text-3xl font-black mt-1 text-gradient">{stats.newCount}</div>
                    </div>
                    <div className="glass-strong p-5">
                        <div className="text-[11px] uppercase tracking-wider text-cyan-300">Contacted</div>
                        <div className="text-3xl font-black mt-1 text-cyan-300">{stats.contacted}</div>
                    </div>
                    <div className="glass-strong p-5">
                        <div className="text-[11px] uppercase tracking-wider text-zinc-400">Closed</div>
                        <div className="text-3xl font-black mt-1 text-zinc-300">{stats.closed}</div>
                    </div>
                </div>

                {/* Filters */}
                <div className="glass-strong p-4 mb-6 flex flex-col lg:flex-row gap-3">
                    <div className="relative flex-1">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                            <IconSearch />
                        </span>
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search by name, email, message, project..."
                            className="w-full glass pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60"
                        />
                    </div>

                    <div className="flex gap-3 flex-wrap">
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="glass px-4 py-2.5 text-sm text-white focus:outline-none focus:border-violet-400/60"
                        >
                            <option value="all">All Statuses</option>
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="closed">Closed</option>
                        </select>

                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="glass px-4 py-2.5 text-sm text-white focus:outline-none focus:border-violet-400/60"
                        >
                            <option value="all">All Project Types</option>
                            {uniqueTypes.map((t) => (
                                <option key={t} value={t}>
                                    {t}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Error / Loading */}
                {loadError && (
                    <div className="glass-strong p-4 mb-6 border border-rose-500/30 text-rose-300 text-sm">
                        {loadError}
                    </div>
                )}

                {loading && submissions.length === 0 && (
                    <div className="text-center py-16 text-zinc-400 text-sm">
                        Loading submissions...
                    </div>
                )}

                {/* Empty State */}
                {!loading && filtered.length === 0 && (
                    <div className="glass-strong p-12 text-center">
                        <div className="text-4xl mb-3">📭</div>
                        <h3 className="text-lg font-bold text-white mb-1">Koi submission nahi mili</h3>
                        <p className="text-sm text-zinc-400">
                            {submissions.length === 0
                                ? "Jab koi visitor form fill karega, wo yahan dikhega."
                                : "Filter change karke try kar."}
                        </p>
                    </div>
                )}

                {/* Submissions List */}
                <div className="space-y-5">
                    {filtered.map((s) => {
                        const st = s.status || "new";
                        return (
                            <div
                                key={s.id}
                                className={`glass-glow p-6 ${st === "new" ? "border-violet-500/35" : ""
                                    }`}
                            >
                                {/* Top row */}
                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                                    <div>
                                        <div className="flex items-center gap-2.5 flex-wrap">
                                            <h2 className="text-lg font-bold text-white">{s.name}</h2>
                                            <span
                                                className={`text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border font-semibold ${statusStyle(
                                                    st
                                                )}`}
                                            >
                                                {st === "new" ? "🔵 New" : st === "contacted" ? "🟢 Contacted" : "⚪ Closed"}
                                            </span>
                                        </div>
                                        <div className="text-xs text-zinc-400 mt-1.5">
                                            {formatDate(s.created_at)}
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 flex-wrap">
                                        <button
                                            onClick={() => copyEmail(s.id, s.email)}
                                            className="glass px-3 py-1.5 rounded-full text-xs text-zinc-300 hover:text-white hover:bg-white/10 transition-all"
                                        >
                                            {copiedId === s.id ? "✓ Copied" : "Copy Email"}
                                        </button>
                                        <button
                                            onClick={() => replyMailto(s)}
                                            className="btn-gradient !py-1.5 !px-4 text-xs inline-flex items-center gap-1.5"
                                        >
                                            <IconMail /> Reply via Email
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

                                {/* Meta pills */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-200">
                                        ✉️ {s.email}
                                    </span>
                                    {s.project_type && (
                                        <span className="text-xs px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-300">
                                            {s.project_type}
                                        </span>
                                    )}
                                    {s.budget && (
                                        <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300">
                                            💰 {s.budget}
                                        </span>
                                    )}
                                </div>

                                {/* Message */}
                                <div className="glass p-4 mb-4">
                                    <div className="text-[10px] uppercase tracking-wider text-zinc-500 mb-1.5">
                                        Message
                                    </div>
                                    <p className="text-sm text-zinc-200 whitespace-pre-wrap leading-relaxed">
                                        {s.message}
                                    </p>
                                </div>

                                {/* Status + Notes */}
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[10px] uppercase tracking-wider text-zinc-500 mb-2">
                                            Lead Status
                                        </label>
                                        <div className="flex gap-2">
                                            {[
                                                { val: "new", label: "New" },
                                                { val: "contacted", label: "Contacted" },
                                                { val: "closed", label: "Closed" },
                                            ].map((opt) => (
                                                <button
                                                    key={opt.val}
                                                    onClick={() => handleStatusChange(s.id, opt.val)}
                                                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${st === opt.val
                                                            ? "bg-gradient-to-r from-violet-500 to-cyan-400 text-white border-transparent shadow-lg shadow-violet-500/25"
                                                            : "bg-white/5 border-white/10 text-zinc-400 hover:text-white hover:bg-white/10"
                                                        }`}
                                                >
                                                    {opt.label}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-[10px] uppercase tracking-wider text-zinc-500 mb-2">
                                            Internal Notes (sirf tu dekh payega)
                                        </label>
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={noteDrafts[s.id] ?? ""}
                                                onChange={(e) =>
                                                    setNoteDrafts((p) => ({ ...p, [s.id]: e.target.value }))
                                                }
                                                placeholder="Call kiya, budget discuss hua..."
                                                className="flex-1 glass px-3.5 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-violet-400/60"
                                            />
                                            <button
                                                onClick={() => handleSaveNote(s.id)}
                                                disabled={savingNoteId === s.id}
                                                className="glass px-3.5 py-2 rounded-xl text-xs font-semibold text-white hover:bg-white/10 transition-all disabled:opacity-50"
                                            >
                                                {savingNoteId === s.id ? "..." : "Save"}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>
        </div>
    );
}