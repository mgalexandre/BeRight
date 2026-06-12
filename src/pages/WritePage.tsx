import { useEffect, useRef } from "react";
import { initWriteEditor } from "../editors/writeEditor";
import { markDirty } from "../store/appStore";

export default function WritePage({ active }: { active: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (active && !initialized.current && hostRef.current) {
      initialized.current = true;
      initWriteEditor(hostRef.current, markDirty);
    }
  }, [active]);

  return (
    <div className={active ? "page" : "page page-hidden"}>
      <div ref={hostRef} className="editor-host" />
    </div>
  );
}
