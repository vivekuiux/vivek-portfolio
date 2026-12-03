"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./Case.module.css";

/** Wide diagrams on phones: scroll sideways, with a soft edge fade and a thin
 *  progress bar showing there's more to see. Does nothing when it all fits. */
export default function HScroll({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [st, setSt] = useState({ over: false, p: 0, w: 1 });
  useEffect(() => {
    const el = box.current!;
    const update = () => {
      const over = el.scrollWidth > el.clientWidth + 4;
      const max = el.scrollWidth - el.clientWidth;
      setSt({ over, p: max > 0 ? el.scrollLeft / max : 0, w: el.clientWidth / el.scrollWidth });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update); ro.observe(el);
    return () => { el.removeEventListener("scroll", update); ro.disconnect(); };
  }, []);
  return (
    <div className={`${s.hs} ${st.over ? s.hsOver : ""} ${st.p > 0.02 ? s.hsL : ""} ${st.p < 0.98 ? s.hsR : ""}`}>
      <div ref={box} className={s.hsBox} tabIndex={st.over ? 0 : -1} aria-label={st.over ? "Diagram, scroll sideways to see all of it" : undefined}>{children}</div>
      {st.over && (
        <div className={s.hsBar} aria-hidden="true">
          <i style={{ width: `${st.w * 100}%`, left: `${st.p * (1 - st.w) * 100}%` }} />
        </div>
      )}
    </div>
  );
}

