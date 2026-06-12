import { UniverSheetsCorePreset } from "@univerjs/preset-sheets-core";
import UniverPresetSheetsCoreEnUS from "@univerjs/preset-sheets-core/locales/en-US";
import {
  CommandType,
  createUniver,
  LocaleType,
  mergeLocales,
} from "@univerjs/presets";
import type { IWorkbookData } from "@univerjs/presets";
import "@univerjs/preset-sheets-core/lib/index.css";

type UniverHandles = ReturnType<typeof createUniver>;

let handles: UniverHandles | null = null;
// Snapshot loaded from a project file before the Sheet tab was ever opened.
let pendingData: IWorkbookData | null = null;
// Suppresses dirty-marking while a snapshot is being loaded programmatically.
let loading = false;

export function initSheetEditor(
  container: HTMLElement,
  onMutation: () => void,
): void {
  if (handles) return;

  loading = true;
  handles = createUniver({
    locale: LocaleType.EN_US,
    locales: { [LocaleType.EN_US]: mergeLocales(UniverPresetSheetsCoreEnUS) },
    presets: [UniverSheetsCorePreset({ container })],
  });

  handles.univerAPI.createWorkbook(pendingData ?? {});
  pendingData = null;

  handles.univerAPI.onCommandExecuted((command) => {
    if (!loading && command.type === CommandType.MUTATION) onMutation();
  });
  setTimeout(() => {
    loading = false;
  }, 0);
}

export function getSheetData(): IWorkbookData | null {
  if (handles) return handles.univerAPI.getActiveWorkbook()?.save() ?? null;
  return pendingData;
}

export function setSheetData(data: IWorkbookData | null): void {
  if (!handles) {
    pendingData = data;
    return;
  }
  loading = true;
  const current = handles.univerAPI.getActiveWorkbook();
  if (current) handles.univerAPI.disposeUnit(current.getId());
  handles.univerAPI.createWorkbook(data ?? {});
  setTimeout(() => {
    loading = false;
  }, 0);
}
