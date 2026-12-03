"use client";
import { useEffect, useRef, useState } from "react";
import s from "./ZoomThink.module.css";
import { CH, CW, LAYERS, Z } from "./layers";

// ───────────────────────────────────────────────────────────────
//  §3 "How I think" — an infinite zoom through the process.
//  Each layer lives inside the centre of the one before it; scroll
//  dives 5× deeper per step, pausing so each step can be read.
// ───────────────────────────────────────────────────────────────

// DRAFT copy. Edit freely.
const STEPS = [
  { word: "Listen.", desc: "Every project starts with people. I sit with them and write down what actually hurts." },
  { word: "Sketch.", desc: "Pen first. It's cheap, it's fast, and nobody falls in love with a sketch." },
  { word: "Structure.", desc: "Wireframes decide what goes where, before anything decides how it looks." },
  { word: "Systemize.", desc: "Tokens, components and rules, so the hundredth screen is as good as the first." },
  { word: "Prototype.", desc: "Real interactions, real content, tested with the same people from step one." },
  { word: "Ship.", desc: "Then it goes live, and I go straight back to listening." },
];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
// dwell on each layer, then dive
const hold = (f: number) => smooth(clamp((f - 0.28) / 0.6, 0, 1));

export default function ZoomThink() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const st = stage.current!;
    let raf = 0, last = -1;
    const progress = () => {
      const r = section.current!.getBoundingClientRect();
      return clamp(-r.top / (r.height - window.innerHeight), 0, 1);
    };
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const W = st.clientWidth, H = st.clientHeight;
      const base = Math.max(W / CW, H / CH); // cover the screen
      const n = LAYERS.length - 1;
      const raw = progress() * n;
      const k = Math.min(Math.floor(raw), n - 1);
      const t = k + hold(raw - k); // continuous depth with pauses
      layers.current.forEach((el, i) => {
        if (!el) return;
        const sc = Math.pow(Z, t - i);
        const visible = sc > 1 / (Z * Z * 1.5) && sc < Z * 1.02;
        el.style.visibility = visible ? "visible" : "hidden";
        if (visible) el.style.transform = `translate(-50%, -50%) scale(${(base * sc).toFixed(5)})`;
      });
      const cur = clamp(Math.round(t), 0, n);
      if (cur !== last) { last = cur; setStep(cur); }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const cur = STEPS[step];
  return (
    <section ref={section} className={s.section} id="about" aria-labelledby="zoom-title">
      <div ref={stage} className={s.stage}>
        {LAYERS.map((L, i) => (
          <div key={i} ref={(el) => { layers.current[i] = el; }} className={s.layer} style={{ zIndex: i + 1 }} aria-hidden="true">
            <svg viewBox={`0 0 ${CW} ${CH}`} width={CW} height={CH}>
              <defs>
                <filter id="sh" x="-10%" y="-10%" width="130%" height="140%">
                  <feDropShadow dx="0" dy="8" stdDeviation="8" floodOpacity="0.14" />
                </filter>
              </defs>
              <rect width={CW} height={CH} fill={L.bg} />
              {L.art}
            </svg>
          </div>
        ))}

        {/* editorial overlay */}
        <div className={s.scrim} aria-hidden="true" style={{ ["--wash" as string]: LAYERS[step].bg }} />
        <header className={s.head}>
          <h2 id="zoom-title" className={s.kicker}>How I <em>think</em></h2>
          <ol className={s.steps} aria-label="My process">
            {STEPS.map((x, i) => (
              <li key={x.word} className={i === step ? s.on : i < step ? s.done : ""}>{x.word.replace(".", "")}</li>
            ))}
          </ol>
        </header>
        <div className={s.copy} key={step}>
          <p className={s.word}>{cur.word}</p>
          <p className={s.desc}>{cur.desc}</p>
        </div>
        <span className={s.hint}>{step < STEPS.length - 1 ? "Scroll to zoom in ↓" : "That's the loop ↺"}</span>
      </div>
    </section>
  );
}
