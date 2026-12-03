"use client";
import { useEffect, useRef, useState } from "react";
import { decision, journey } from "@/content/case-wellness";
import w from "./Wellness.module.css";

/** One visitor walks the site. Before: they leave at the first wall. After: they reach "Booked". */
export function JourneyMap() {
  const [mode, setMode] = useState<"before" | "after">("before");
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setMode((m) => (m === "before" ? "after" : "before")), 6000);
    return () => clearInterval(t);
  }, [auto, seen]);
  const pick = (m: "before" | "after") => { setAuto(false); setMode(m); };

  return (
    <div ref={root} className={`${w.jMap} ${mode === "after" ? w.jAfter : w.jBefore} ${seen ? w.jGo : ""}`}>
      <div className={w.jBar}>
        <div className={w.seg} role="group" aria-label="Show the old or new site">
          <button type="button" aria-pressed={mode === "before"} onClick={() => pick("before")}>Old site</button>
          <button type="button" aria-pressed={mode === "after"} onClick={() => pick("after")}>New site</button>
        </div>
      </div>
      <div className={w.jTrack}>
        <div className={w.jLine}><i key={mode} className={w.jFill} /></div>
        <i key={`v${mode}`} className={w.jVisitor} aria-hidden="true" />
        <span key={`e${mode}`} className={w.jEnd}>{mode === "before" ? "Left the site" : "✓ Booked"}</span>
      </div>
      <ol className={w.jStages}>
        {journey.stages.map((s, i) => (
          <li key={s.k} style={{ ["--i" as string]: i }}>
            <i className={w.jDot} />
            <b>{s.k}</b>
            <p className={w.jQ}>“{s.q}”</p>
            <p key={mode} className={w.jA}>{mode === "before" ? s.before : s.after}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Old booking path against the new one, step by step. */
export function StepsRace() {
  const root = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={root} className={`${w.race} ${go ? w.raceGo : ""}`}>
      {[{ k: "Old way", list: decision.before, bad: true }, { k: "New way", list: decision.after, bad: false }].map((r) => (
        <div key={r.k} className={`${w.raceRow} ${r.bad ? w.raceBad : w.raceGood}`}>
          <p className={w.raceK}>{r.k}<span>{r.list.length} steps</span></p>
          <ol>
            {r.list.map((s, i) => (<li key={s} style={{ ["--i" as string]: i }}><i>{i + 1}</i>{s}</li>))}
            <li className={w.raceEnd} style={{ ["--i" as string]: r.list.length }}>{r.bad ? "…maybe booked" : "✓ Booked"}</li>
          </ol>
        </div>
      ))}
    </div>
  );
}
