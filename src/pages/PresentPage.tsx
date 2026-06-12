export default function PresentPage({ active }: { active: boolean }) {
  return (
    <div className={active ? "page page-present" : "page page-present page-hidden"}>
      <div className="present-placeholder">
        <span className="present-placeholder-icon">▶</span>
        <h2>Present</h2>
        <p>Presentations are coming in a future version of BeRight.</p>
      </div>
    </div>
  );
}
