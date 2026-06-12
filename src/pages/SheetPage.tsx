import { useEffect, useRef } from "react";
import { initSheetEditor } from "../editors/sheetEditor";
import { markDirty } from "../store/appStore";

export default function SheetPage({ active }: { active: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (active && !initialized.current && hostRef.current) {
      initialized.current = true;
      initSheetEditor(hostRef.current, markDirty);
    }
  }, [active]);

  return (
    <div className={active ? "page" : "page page-hidden"}>
      <div ref={hostRef} className="editor-host" />
    </div>
  );
}
