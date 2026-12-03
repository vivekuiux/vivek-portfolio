"use client";
import { useEffect, useRef, useState } from "react";
import g from "./Glass.module.css";

// A small glass lab. Real CSS glass on top, and a simple WCAG-based model underneath:
//  - "under"  = what the eye gets behind the card. Blur averages a busy backdrop toward its mean.
//  - "surface" = under, mixed with see-through white (the fill).
//  Three checks: can you see the card, can you read it, does it still look like glass.

type RGB = [number, number, number];
const BACKS: { k: string; css: string; mean: RGB; worst: RGB }[] = [
  { k: "White panel", css: "#FFFFFF", mean: [255, 255, 255], worst: [255, 255, 255] },
  { k: "Soft colour", css: "linear-gradient(135deg,#7FA8F2 0%,#A795EE 55%,#F0A1B4 100%)", mean: [165, 160, 230], worst: [127, 168, 242] },
  { k: "Busy photo", css: "radial-gradient(circle at 22% 30%,#F2994A 0 14%,transparent 15%),radial-gradient(circle at 70% 64%,#0E1A3A 0 22%,transparent 23%),radial-gradient(circle at 82% 22%,#2BB3A3 0 12%,transparent 13%),linear-gradient(160deg,#28406E,#121B33 70%)", mean: [58, 72, 108], worst: [14, 26, 58] },
];
const PRESETS = [
  { k: "Nav bar", blur: 40, fill: 12 },
  { k: "Card", blur: 30, fill: 16 },
  { k: "Button", blur: 24, fill: 20 },
];

const lin = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const lum = ([r, gg, b]: RGB) => 0.2126 * lin(r) + 0.7152 * lin(gg) + 0.0722 * lin(b);
const ratio = (a: RGB, b: RGB) => { const [h, l] = [lum(a), lum(b)].sort((x, y) => y - x); return (h + 0.05) / (l + 0.05); };
const mix = (a: RGB, b: RGB, t: number): RGB => [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t) as RGB;
const TEXT: RGB = [17, 17, 17];

export default function GlassCheck() {
  const [bi, setBi] = useState(2);
  const [blur, setBlur] = useState(30);
  const [fill, setFill] = useState(16);
  const bk = BACKS[bi];
  const root = useRef<HTMLElement>(null);
  const touched = useRef(false);

  // First time it's seen: play a short demo. Start clear, apply my Card preset (text fails on a busy photo),
  // then add blur and white until all three checks pass. Stops the moment the visitor touches anything.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, timer = 0;
    const tween = (b0: number, f0: number, b1: number, f1: number, ms: number, done?: () => void) => {
      const t0 = performance.now();
      const step = (now: number) => {
        if (touched.current) return;
        const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3);
        setBlur(Math.round(b0 + (b1 - b0) * e)); setFill(Math.round(f0 + (f1 - f0) * e));
        if (k < 1) raf = requestAnimationFrame(step); else if (done) timer = window.setTimeout(done, 1400);
      };
      raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      tween(0, 0, 30, 16, 1500, () => tween(30, 16, 42, 32, 1600));
    }, { threshold: 0.5 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); clearTimeout(timer); };
  }, []);
  const hand = () => { touched.current = true; };

  const under = mix(bk.worst, bk.mean, Math.min(1, blur / 40));
  const surface = mix(under, [255, 255, 255], fill / 100);
  const see = ratio(surface, bk.mean);
  const read = ratio(surface, TEXT);
  const checks = [
    { k: "Can you see the card?", v: `${see.toFixed(2)}:1`, ok: see >= 1.1 ? 2 : see >= 1.03 ? 1 : 0, say: see >= 1.1 ? "Yes" : see >= 1.03 ? "Barely" : "No, it's gone" },
    { k: "Can you read it?", v: `${read.toFixed(1)}:1`, ok: read >= 4.5 ? 2 : read >= 3 ? 1 : 0, say: read >= 4.5 ? "Yes" : read >= 3 ? "Only large text" : "No" },
    { k: "Still looks like glass?", v: `${fill}% white`, ok: fill <= 35 ? 2 : fill <= 50 ? 1 : 0, say: fill <= 35 ? "Yes" : fill <= 50 ? "Getting solid" : "No, it's a white box" },
  ];
  const all = checks.every((c) => c.ok === 2);

  return (
    <figure ref={root} className={g.lab} onPointerDown={hand} onKeyDown={hand}>
      <div className={g.labStage} style={{ background: bk.css }}>
        <div className={g.labCard} style={{ backdropFilter: `blur(${blur}px)`, WebkitBackdropFilter: `blur(${blur}px)`, background: `rgba(255,255,255,${fill / 100})` }}>
          <b>EAP-101</b>
          <span>Online · 22 clients · 2 alarms</span>
        </div>
      </div>

      <div className={g.labSide}>
        <div className={g.seg} role="group" aria-label="What sits behind the card">
          {BACKS.map((b, i) => (<button key={b.k} type="button" aria-pressed={bi === i} onClick={() => setBi(i)}>{b.k}</button>))}
        </div>
        <label className={g.slider}><span>Blur <b>{blur}</b></span><input type="range" min={0} max={60} value={blur} onChange={(e) => setBlur(+e.target.value)} /></label>
        <label className={g.slider}><span>See-through white <b>{fill}%</b></span><input type="range" min={0} max={80} value={fill} onChange={(e) => setFill(+e.target.value)} /></label>
        <div className={g.presets}>
          <span>My presets:</span>
          {PRESETS.map((p) => (<button key={p.k} type="button" onClick={() => { setBlur(p.blur); setFill(p.fill); }}>{p.k}</button>))}
        </div>
        <ul className={g.checks} aria-live="polite">
          {checks.map((c) => (
            <li key={c.k} data-ok={c.ok}>
              <span>{c.k}</span>
              <b>{c.say}</b>
              <i>{c.v}</i>
            </li>
          ))}
        </ul>
        <p className={g.labSay}>{bi === 0 ? "On white, nothing works. Glass needs something behind it." : all ? "All green. This is where glass works." : "Not yet. Keep adjusting."}</p>
      </div>
    </figure>
  );
}
