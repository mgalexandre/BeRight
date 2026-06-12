import { UniverDocsCorePreset } from "@univerjs/preset-docs-core";
import UniverPresetDocsCoreEnUS from "@univerjs/preset-docs-core/locales/en-US";
import {
  CommandType,
  createUniver,
  LocaleType,
  mergeLocales,
} from "@univerjs/presets";
import type { IDocumentData } from "@univerjs/presets";
import "@univerjs/preset-docs-core/lib/index.css";

type UniverHandles = ReturnType<typeof createUniver>;

let handles: UniverHandles | null = null;
// Snapshot loaded from a project file before the Write tab was ever opened.
let pendingData: IDocumentData | null = null;
// Suppresses dirty-marking while a snapshot is being loaded programmatically.
let loading = false;

export function initWriteEditor(
  container: HTMLElement,
  onMutation: () => void,
): void {
  if (handles) return;

  loading = true;
  handles = createUniver({
    locale: LocaleType.EN_US,
    locales: { [LocaleType.EN_US]: mergeLocales(UniverPresetDocsCoreEnUS) },
    presets: [UniverDocsCorePreset({ container })],
  });

  handles.univerAPI.createUniverDoc(pendingData ?? {});
  pendingData = null;

  handles.univerAPI.onCommandExecuted((command) => {
    if (!loading && command.type === CommandType.MUTATION) onMutation();
  });
  setTimeout(() => {
    loading = false;
  }, 0);
}

export function getWriteData(): IDocumentData | null {
  if (handles) {
    return handles.univerAPI.getActiveDocument()?.getSnapshot() ?? null;
  }
  return pendingData;
}

export function setWriteData(data: IDocumentData | null): void {
  if (!handles) {
    pendingData = data;
    return;
  }
  loading = true;
  const current = handles.univerAPI.getActiveDocument();
  if (current) handles.univerAPI.disposeUnit(current.getId());
  handles.univerAPI.createUniverDoc(data ?? {});
  setTimeout(() => {
    loading = false;
  }, 0);
}
