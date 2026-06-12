import { newProject, openProject, saveProject } from "../project/fileOps";
import { useAppStore } from "../store/appStore";
import PageSwitcher from "./PageSwitcher";

export default function TitleBar() {
  const projectName = useAppStore((s) => s.projectName);
  const dirty = useAppStore((s) => s.dirty);

  return (
    <header className="title-bar" data-tauri-drag-region>
      <span className="title-bar-left" data-tauri-drag-region>
        <span className="title-bar-mark" data-tauri-drag-region />
        <span className="title-bar-project" data-tauri-drag-region>
          {projectName}
        </span>
        <span
          className={dirty ? "title-bar-dirty title-bar-dirty-on" : "title-bar-dirty"}
          title={dirty ? "Unsaved changes" : "Saved"}
        />
      </span>

      <PageSwitcher />

      <span className="title-bar-actions">
        <button onClick={() => void newProject()}>New</button>
        <button onClick={() => void openProject()}>Open</button>
        <button className="title-bar-save" onClick={() => void saveProject()}>
          Save
        </button>
      </span>
    </header>
  );
}
