import type { IDocumentData, IWorkbookData } from "@univerjs/presets";

export const BERIGHT_VERSION = 1;
export const BERIGHT_EXTENSION = "beright";

export interface BeRightProject {
  version: number;
  meta: {
    name: string;
    createdAt: string;
    modifiedAt: string;
  };
  write: IDocumentData | null;
  sheet: IWorkbookData | null;
  present: null;
}

export function createProject(name: string): BeRightProject {
  const now = new Date().toISOString();
  return {
    version: BERIGHT_VERSION,
    meta: { name, createdAt: now, modifiedAt: now },
    write: null,
    sheet: null,
    present: null,
  };
}

export function serializeProject(project: BeRightProject): string {
  return JSON.stringify(project);
}

export function parseProject(text: string): BeRightProject {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error("Not a valid BeRight project file (invalid JSON).");
  }
  const project = raw as Partial<BeRightProject>;
  if (
    typeof project !== "object" ||
    project === null ||
    typeof project.version !== "number" ||
    typeof project.meta?.name !== "string"
  ) {
    throw new Error("Not a valid BeRight project file (missing fields).");
  }
  if (project.version > BERIGHT_VERSION) {
    throw new Error(
      "This project was created by a newer version of BeRight.",
    );
  }
  return {
    version: project.version,
    meta: project.meta,
    write: project.write ?? null,
    sheet: project.sheet ?? null,
    present: null,
  };
}
