import type { ReactNode } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { useAppStore } from "../store/appStore";
import type { PageId } from "../store/appStore";

const PAGES: { value: PageId; label: string; icon: ReactNode }[] = [
  {
    value: "write",
    label: "Write",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M3 13h10" opacity="0.45" />
        <path d="M10.8 2.7a1.2 1.2 0 0 1 1.7 1.7L6 10.9l-2.4.7.7-2.4 6.5-6.5Z" />
      </svg>
    ),
  },
  {
    value: "sheet",
    label: "Sheet",
    icon: (
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <rect x="2.5" y="2.5" width="11" height="11" rx="1.5" />
        <path d="M2.5 6.5h11M6.5 6.5v7" opacity="0.6" />
      </svg>
    ),
  },
  {
    value: "present",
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

  return (
    <SegmentedControl
      items={PAGES}
      value={activePage}
      onValueChange={setActivePage}
    />
  );
}
