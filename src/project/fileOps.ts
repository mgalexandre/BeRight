import { ask, message, open, save } from "@tauri-apps/plugin-dialog";
import { readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";
import { getSheetData, setSheetData } from "../editors/sheetEditor";
import { getWriteData, setWriteData } from "../editors/writeEditor";
import { useAppStore } from "../store/appStore";
import {
  BERIGHT_EXTENSION,
  createProject,
  parseProject,
  serializeProject,
} from "./format";

const FILE_FILTER = [
  { name: "BeRight Project", extensions: [BERIGHT_EXTENSION] },
];
const RECENTS_KEY = "beright.recentFiles";
const MAX_RECENTS = 8;

export function getRecentFiles(): string[] {
  try {
    return JSON.parse(localStorage.getItem(RECENTS_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function addRecentFile(path: string): void {
  const recents = [path, ...getRecentFiles().filter((p) => p !== path)];
  localStorage.setItem(RECENTS_KEY, JSON.stringify(recents.slice(0, MAX_RECENTS)));
}

function projectNameFromPath(path: string): string {
  const base = path.split("/").pop() ?? path;
  return base.replace(new RegExp(`\\.${BERIGHT_EXTENSION}$`), "");
}

/** Returns true if it is safe to discard the current project. */
async function confirmDiscard(): Promise<boolean> {
  if (!useAppStore.getState().dirty) return true;
  return ask("You have unsaved changes. Discard them?", {
    title: "Unsaved Changes",
    kind: "warning",
    okLabel: "Discard",
    cancelLabel: "Cancel",
  });
}

export async function newProject(): Promise<void> {
  if (!(await confirmDiscard())) return;
  setWriteData(null);
  setSheetData(null);
  useAppStore.getState().setProject(null, "Untitled Project");
  clearDirtySoon();
}

export async function openProject(presetPath?: string): Promise<void> {
  if (!(await confirmDiscard())) return;

  let path = presetPath;
  if (!path) {
    const picked = await open({ filters: FILE_FILTER, multiple: false });
    if (typeof picked !== "string") return;
    path = picked;
  }

  try {
    const project = parseProject(await readTextFile(path));
    setWriteData(project.write);
    setSheetData(project.sheet);
    useAppStore.getState().setProject(path, project.meta.name);
    addRecentFile(path);
    clearDirtySoon();
  } catch (err) {
    await message(err instanceof Error ? err.message : String(err), {
      title: "Could Not Open Project",
      kind: "error",
    });
  }
}

export async function saveProject(saveAs = false): Promise<void> {
  const store = useAppStore.getState();

  let path = saveAs ? null : store.filePath;
  if (!path) {
    path = await save({
      filters: FILE_FILTER,
      defaultPath: `${store.projectName}.${BERIGHT_EXTENSION}`,
    });
    if (!path) return;
    if (!path.endsWith(`.${BERIGHT_EXTENSION}`)) {
      path = `${path}.${BERIGHT_EXTENSION}`;
    }
  }

  const name = projectNameFromPath(path);
  const project = createProject(name);
  project.write = getWriteData();
  project.sheet = getSheetData();
  project.meta.modifiedAt = new Date().toISOString();

  try {
    await writeTextFile(path, serializeProject(project));
    useAppStore.getState().setProject(path, name);
    addRecentFile(path);
  } catch (err) {
    await message(err instanceof Error ? err.message : String(err), {
      title: "Could Not Save Project",
      kind: "error",
    });
  }
}

// Loading snapshots fires Univer mutations asynchronously; clear the dirty
// flag after they settle so a freshly opened project doesn't look edited.
function clearDirtySoon(): void {
  setTimeout(() => useAppStore.getState().setDirty(false), 50);
}
