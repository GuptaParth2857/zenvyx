export type StoredSubmission = {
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

declare global {
    // eslint-disable-next-line no-var
    var __zenvyxMemorySubmissions: StoredSubmission[] | undefined;
}

export function getMemorySubmissions(): StoredSubmission[] {
    if (!globalThis.__zenvyxMemorySubmissions) {
        globalThis.__zenvyxMemorySubmissions = [];
    }
    return globalThis.__zenvyxMemorySubmissions;
}

export function addMemorySubmission(
    input: Omit<StoredSubmission, "id" | "created_at" | "status" | "notes">
): StoredSubmission {
    const list = getMemorySubmissions();
    const item: StoredSubmission = {
        id: `mem_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        ...input,
        status: "new",
        notes: "",
        created_at: new Date().toISOString(),
    };
    list.unshift(item);
    return item;
}

export function updateMemorySubmission(
    id: string,
    updates: Partial<StoredSubmission>
): StoredSubmission | null {
    const list = getMemorySubmissions();
    const idx = list.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    list[idx] = { ...list[idx], ...updates };
    return list[idx];
}

export function deleteMemorySubmission(id: string): boolean {
    const list = getMemorySubmissions();
    const idx = list.findIndex((s) => s.id === id);
    if (idx === -1) return false;
    list.splice(idx, 1);
    return true;
}