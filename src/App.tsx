import { useEffect } from "react";
import { ask } from "@tauri-apps/plugin-dialog";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { setupAppMenu } from "./appMenu";
import TitleBar from "./components/TitleBar";
import PresentPage from "./pages/PresentPage";
import SheetPage from "./pages/SheetPage";
import WritePage from "./pages/WritePage";
import { useAppStore } from "./store/appStore";
import "./styles.css";

let shellInitialized = false;

export default function App() {
  const activePage = useAppStore((s) => s.activePage);
  const projectName = useAppStore((s) => s.projectName);
  const dirty = useAppStore((s) => s.dirty);
  const filePath = useAppStore((s) => s.filePath);

  useEffect(() => {
    if (shellInitialized) return;
    shellInitialized = true;

    void setupAppMenu();
    void getCurrentWindow().onCloseRequested(async (event) => {
      if (!useAppStore.getState().dirty) return;
      const discard = await ask(
        "You have unsaved changes. Quit without saving?",
        {
          title: "Unsaved Changes",
          kind: "warning",
          okLabel: "Quit",
          cancelLabel: "Cancel",
        },
      );
      if (!discard) event.preventDefault();
    });
  }, []);

  // Keep the recent-files submenu in sync after open/save.
  useEffect(() => {
    if (filePath) void setupAppMenu();
  }, [filePath]);

  useEffect(() => {
    void getCurrentWindow().setTitle(
      `${projectName}${dirty ? " — Edited" : ""}`,
    );
  }, [projectName, dirty]);

  return (
    <div className="app-shell" data-page={activePage}>
      <TitleBar />
      <main className="page-container">
        <span className="page-glow page-glow-write" />
        <span className="page-glow page-glow-sheet" />
        <span className="page-glow page-glow-present" />
        <WritePage active={activePage === "write"} />
        <SheetPage active={activePage === "sheet"} />
        <PresentPage active={activePage === "present"} />
      </main>
    </div>
  );
}
