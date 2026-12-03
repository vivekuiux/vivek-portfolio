"use client";
import { useEffect, useState } from "react";

/** Toggles html.dm (grid overlay + rationale notes). Press D anywhere, or use the nav button. */
export function toggleDesignerMode() {
  window.dispatchEvent(new Event("vx:dm-toggle"));
}

export function useDesignerMode() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const sync = () => setOn(document.documentElement.classList.contains("dm"));
    window.addEventListener("vx:dm-state", sync);
    sync();
    return () => window.removeEventListener("vx:dm-state", sync);
  }, []);
  return on;
}

export default function DesignerMode() {
  const [w, setW] = useState("184px");
  useEffect(() => {
    const flip = () => {
      document.documentElement.classList.toggle("dm");
      window.dispatchEvent(new Event("vx:dm-state"));
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if ((e.key === "d" || e.key === "D") && !e.metaKey && !e.ctrlKey && !e.altKey && !/input|textarea|select/i.test(t.tagName) && !t.isContentEditable) flip();
    };
    const measure = () => setW(getComputedStyle(document.documentElement).getPropertyValue("--margin").trim());
    window.addEventListener("vx:dm-toggle", flip);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      window.removeEventListener("vx:dm-toggle", flip);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", measure);
    };
  }, []);
  return (
    <div className="dm-grid" aria-hidden="true">
      <div className="margin-line" data-w={w} />
      <div className="cols">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
    </div>
  );
}
