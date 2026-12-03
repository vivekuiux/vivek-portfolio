"use client";
import { useEffect, useRef, useState } from "react";
import { decode, LOADER_MS } from "@/lib/motion";

const TOTAL = 18;

/** First-visit "network discovery" loader. ≤ 1.25s, skippable, never shown again this session. */
export default function Loader() {
  const [label, setLabel] = useState("discovering nodes");
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    // Repeat visits: html.booted already hides the loader via CSS.
    if (document.documentElement.classList.contains("booted")) return;
    const cancel = decode("discovering nodes", setLabel);
    let i = 0;
    const tick = window.setInterval(() => {
      i = Math.min(TOTAL, i + 1);
      setN(i);
      if (bar.current) bar.current.style.transform = `scaleX(${i / TOTAL})`;
      if (i >= TOTAL) window.clearInterval(tick);
    }, 55);
    const end = window.setTimeout(() => setDone(true), LOADER_MS);
    return () => {
      cancel();
      window.clearInterval(tick);
      window.clearTimeout(end);
    };
  }, []);

  return (
    <div className={`loader${done ? " done" : ""}`} aria-hidden={done}>
      <div className="box">
        <div className="row pix">
          <span>{label}</span>
          <span>
            {String(n).padStart(2, "0")}/{TOTAL}
          </span>
        </div>
        <div className="track">
          <i ref={bar} />
        </div>
        <button className="skipbtn" type="button" onClick={() => setDone(true)}>
          skip
        </button>
      </div>
    </div>
  );
}
