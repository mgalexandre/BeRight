export default function PresentPage({ active }: { active: boolean }) {
  return (
    <div className={active ? "page page-present" : "page page-present page-hidden"}>
      <div className="present-placeholder">
        <span className="present-placeholder-icon">
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <rect x="6" y="9" width="36" height="26" rx="3" />
            <path d="M20.5 17.5v9l8-4.5-8-4.5Z" fill="currentColor" stroke="none" />
            <path d="M24 35v5M17 40h14" strokeLinecap="round" opacity="0.5" />
          </svg>
        </span>
        <h2>Present</h2>
        <p>Presentations are coming in a future version of BeRight.</p>
      </div>
    </div>
  );
}
