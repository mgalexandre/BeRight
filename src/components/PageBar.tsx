import { useAppStore } from "../store/appStore";
import type { PageId } from "../store/appStore";

const PAGES: { id: PageId; label: string; icon: string }[] = [
  { id: "write", label: "Write", icon: "✎" },
  { id: "sheet", label: "Sheet", icon: "▦" },
  { id: "present", label: "Present", icon: "▶" },
];

export default function PageBar() {
  const activePage = useAppStore((s) => s.activePage);
  const setActivePage = useAppStore((s) => s.setActivePage);

  return (
    <nav className="page-bar">
      {PAGES.map((page) => (
        <button
          key={page.id}
          className={
            activePage === page.id ? "page-tab page-tab-active" : "page-tab"
          }
          onClick={() => setActivePage(page.id)}
        >
          <span className="page-tab-icon">{page.icon}</span>
          <span className="page-tab-label">{page.label}</span>
        </button>
      ))}
    </nav>
  );
}
