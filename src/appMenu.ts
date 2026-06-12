import {
  Menu,
  MenuItem,
  PredefinedMenuItem,
  Submenu,
} from "@tauri-apps/api/menu";
import {
  getRecentFiles,
  newProject,
  openProject,
  saveProject,
} from "./project/fileOps";

export async function setupAppMenu(): Promise<void> {
  const appSubmenu = await Submenu.new({
    text: "BeRight",
    items: [
      await PredefinedMenuItem.new({ item: "Quit", text: "Quit BeRight" }),
    ],
  });

  const recents = getRecentFiles();
  const recentItems = await Promise.all(
    recents.map((path) =>
      MenuItem.new({
        text: path.split("/").pop() ?? path,
        action: () => void openProject(path),
      }),
    ),
  );
  const openRecentSubmenu = await Submenu.new({
    text: "Open Recent",
    enabled: recents.length > 0,
    items: recentItems,
  });

  const fileSubmenu = await Submenu.new({
    text: "File",
    items: [
      await MenuItem.new({
        text: "New Project",
        accelerator: "CmdOrCtrl+N",
        action: () => void newProject(),
      }),
      await MenuItem.new({
        text: "Open…",
        accelerator: "CmdOrCtrl+O",
        action: () => void openProject(),
      }),
      openRecentSubmenu,
      await PredefinedMenuItem.new({ item: "Separator" }),
      await MenuItem.new({
        text: "Save",
        accelerator: "CmdOrCtrl+S",
        action: () => void saveProject(),
      }),
      await MenuItem.new({
        text: "Save As…",
        accelerator: "CmdOrCtrl+Shift+S",
        action: () => void saveProject(true),
      }),
    ],
  });

  const editSubmenu = await Submenu.new({
    text: "Edit",
    items: await Promise.all(
      (["Undo", "Redo", "Separator", "Cut", "Copy", "Paste", "SelectAll"] as const).map(
        (item) => PredefinedMenuItem.new({ item }),
      ),
    ),
  });

  const menu = await Menu.new({
    items: [appSubmenu, fileSubmenu, editSubmenu],
  });
  await menu.setAsAppMenu();
}
