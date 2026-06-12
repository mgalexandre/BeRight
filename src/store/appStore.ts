import { create } from "zustand";

export type PageId = "write" | "sheet" | "present";

interface AppState {
  activePage: PageId;
  /** Pages that have been visited at least once (their editor is initialized). */
  visited: Record<PageId, boolean>;
  filePath: string | null;
  projectName: string;
  dirty: boolean;
  setActivePage: (page: PageId) => void;
  setProject: (filePath: string | null, projectName: string) => void;
  setDirty: (dirty: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activePage: "write",
  visited: { write: false, sheet: false, present: false },
  filePath: null,
  projectName: "Untitled Project",
  dirty: false,
  setActivePage: (page) =>
    set((s) => ({
      activePage: page,
      visited: { ...s.visited, [page]: true },
    })),
  setProject: (filePath, projectName) =>
    set({ filePath, projectName, dirty: false }),
  setDirty: (dirty) => set({ dirty }),
}));

export function markDirty() {
  const s = useAppStore.getState();
  if (!s.dirty) s.setDirty(true);
}
