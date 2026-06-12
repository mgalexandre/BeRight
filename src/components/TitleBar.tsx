import { newProject, openProject, saveProject } from "../project/fileOps";
import { useAppStore } from "../store/appStore";

export default function TitleBar() {
  const projectName = useAppStore((s) => s.projectName);
  const dirty = useAppStore((s) => s.dirty);

  return (
    <header className="title-bar" data-tauri-drag-region>
      <span className="title-bar-brand" data-tauri-drag-region>
        BeRight
      </span>
      <span className="title-bar-project" data-tauri-drag-region>
        {projectName}
        {dirty && <span className="title-bar-dirty" title="Unsaved changes" />}
      </span>
      <span className="title-bar-actions">
        <button onClick={() => void newProject()}>New</button>
        <button onClick={() => void openProject()}>Open</button>
        <button onClick={() => void saveProject()}>Save</button>
      </span>
    </header>
  );
}
