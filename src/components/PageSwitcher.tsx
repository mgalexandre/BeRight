import type { ReactNode } from "react";
import { useAppStore } from "../store/appStore";
import type { PageId } from "../store/appStore";

const PAGES: { id: PageId; label: string; icon: ReactNode }[] = [
  {
    id: "write",
    label: "Write",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M3 13h10" opacity="0.45" />
        <path d="M10.8 2.7a1.2 1.2 0 0 1 1.7 1.7L6 10.9l-2.4.7.7-2.4 6.5-6.5Z" />
      </svg>
    ),
  },
  {
    id: "sheet",
    label: "Sheet",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" />
        <path d="M2.5 6.5h11M6.5 6.5v7" opacity="0.6" />
      </svg>
    ),
  },
  {
    id: "present",
    label: "Present",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.2 5.1v5.8l4.9-2.9-4.9-2.9Z" />
      </svg>
    ),
  },
];

export default function PageSwitcher() {
  const activePage = useAppStore((s) => s.activePage);
  const setActivePage = useAppStore((s) => s.setActivePage);
  const activeIndex = PAGES.findIndex((p) => p.id === activePage);

  return (
    <div className="switcher" role="tablist" aria-label="Pages">
      <span
        className="switcher-thumb"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {PAGES.map((page) => (
        <button
          key={page.id}
          role="tab"
          aria-selected={activePage === page.id}
          className={
            activePage === page.id
              ? "switcher-tab switcher-tab-active"
              : "switcher-tab"
          }
          onClick={() => setActivePage(page.id)}
        >
          <span className="switcher-tab-icon">{page.icon}</span>
          {page.label}
        </button>
      ))}
    </div>
  );
}
