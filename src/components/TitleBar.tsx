import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { newProject, openProject, saveProject } from "../project/fileOps";
import { useAppStore } from "../store/appStore";
import PageSwitcher from "./PageSwitcher";

export default function TitleBar() {
  const projectName = useAppStore((s) => s.projectName);
  const dirty = useAppStore((s) => s.dirty);

  return (
    <header
      data-tauri-drag-region
      className={cn(
        "relative z-10 grid h-[46px] shrink-0 select-none",
        "grid-cols-[1fr_auto_1fr] items-center pr-3.5 pl-[86px]",
        "border-b border-border",
        "bg-gradient-to-b from-white/3 to-transparent",
      )}
    >
      <span className="flex min-w-0 items-center gap-2.5" data-tauri-drag-region>
        <span
          data-tauri-drag-region
          className={cn(
            "size-[9px] shrink-0 rounded-[3px] bg-(--accent-page)",
            "shadow-[0_0_10px_color-mix(in_srgb,var(--accent-page)_55%,transparent)]",
            "transition-colors duration-400",
          )}
        />
        <span
          data-tauri-drag-region
          className="truncate text-[12.5px] font-medium text-muted-foreground"
        >
          {projectName}
        </span>
        <span
          title={dirty ? "Unsaved changes" : "Saved"}
          className={cn(
            "size-1.5 shrink-0 rounded-full transition-all duration-200",
            dirty ? "scale-100 bg-(--accent-page) opacity-100" : "scale-50 opacity-0",
          )}
        />
      </span>

      <PageSwitcher />

      <span className="flex justify-end gap-0.5">
        <Button variant="ghost" size="sm" className="h-7 px-2.5 text-xs text-muted-foreground hover:text-foreground" onClick={() => void newProject()}>
          New
        </Button>
        <Button variant="ghost" size="sm" className="h-7 px-2.5 text-xs text-muted-foreground hover:text-foreground" onClick={() => void openProject()}>
          Open
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className={cn(
            "h-7 px-2.5 text-xs",
            "text-[color-mix(in_srgb,var(--accent-page)_80%,var(--foreground))]",
            "hover:bg-[color-mix(in_srgb,var(--accent-page)_14%,transparent)]",
          )}
          onClick={() => void saveProject()}
        >
          Save
        </Button>
      </span>
    </header>
  );
}
