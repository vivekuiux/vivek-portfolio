"use client";
import { useEffect, useRef, useState } from "react";
import s from "./Affinity.module.css";

// ───────────────────────────────────────────────────────────────
//  §3 "How I think" — an affinity map. A messy wall of sticky notes
//  sorts itself into themes as you scroll. Every note is draggable.
// ───────────────────────────────────────────────────────────────

// DRAFT copy: Vivek's process, written short. Edit freely.
const CLUSTERS = [
  { label: "Listen first", tint: "#FFF6CC", notes: ["Sit with the people who use it.", "What they say ≠ what they do.", "Find where it actually breaks."] },
  { label: "Untangle", tint: "#E3F0FF", notes: ["Map the relationships.", "Remove until it hurts.", "One screen, one job."] },
  { label: "Build the tool", tint: "#E6F7EC", notes: ["Prototype the real thing.", "No tool? Make one.", "Claude is my pair designer."] },
  { label: "Ship & learn", tint: "#FFE6EE", notes: ["Ship small, ship often.", "Measure, then argue.", "Keep the trade-offs visible."] },
];
const NOTES = CLUSTERS.flatMap((c, ci) => c.notes.map((text, k) => ({ text, ci, k, tint: c.tint })));

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function Affinity() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const notes = useRef<(HTMLDivElement | null)[]>([]);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const loops = useRef<(SVGPathElement | null)[]>([]);
  const offsets = useRef(NOTES.map(() => ({ x: 0, y: 0, tilt: 0 })));
  const [sorted, setSorted] = useState(false);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const st = stage.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, W = 0, H = 0, wasSorted = false;
    let drag = -1, last = { x: 0, y: 0 }, zTop = 100;
    const zs = NOTES.map(() => 0); // last-touched notes stay on top

    // seeded scatter so the mess is the same every visit
    let seed = 21;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const scatter = NOTES.map(() => ({ x: rnd(), y: rnd(), r: (rnd() - 0.5) * 28 }));
    const tilt = NOTES.map(() => (rnd() - 0.5) * 6);

    const layout = () => {
      W = st.clientWidth; H = st.clientHeight;
      const mobile = W < 760;
      const nw = mobile ? Math.min(140, W * 0.36) : clamp(W * 0.13, 160, 200);
      const nh = mobile ? nw * 0.62 : nw * 0.86;
      const cols = mobile ? 2 : 4;
      const g = mobile ? 16 : Math.max(24, W * 0.03);
      const top = mobile ? H * 0.3 : H * 0.36;
      const colW = (W - g * 2) / cols;
      const rows = mobile ? 2 : 1;
      const rowH = (H - top - (mobile ? 40 : 60)) / rows;
      const clusterAt = (ci: number) => ({ x: g + colW * (ci % cols) + colW / 2, y: top + rowH * Math.floor(ci / cols) });
      return { mobile, nw, nh, colW, rowH, clusterAt, top };
    };
    let L = layout();

    const progress = () => {
      const r = section.current!.getBoundingClientRect();
      return clamp(-r.top / (r.height - window.innerHeight), 0, 1);
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const p = reduce ? 1 : progress();
      NOTES.forEach((n, i) => {
        const el = notes.current[i];
        if (!el) return;
        const sc = scatter[i];
        const sx = sc.x * (W - L.nw) + L.nw / 2, sy = L.top * 0.55 + sc.y * (H - L.top * 0.55 - L.nh) + L.nh / 2;
        const c = L.clusterAt(n.ci);
        const stackStep = L.mobile ? L.nh * 0.6 : L.nh * 0.72;
        const tx = c.x + (n.k - 1) * (L.mobile ? 8 : 14), ty = c.y + 46 + L.nh / 2 + n.k * stackStep;
        const t = ease(clamp((p - 0.18 - i * 0.022) / 0.3, 0, 1)); // staggered: notes fly one by one
        const o = offsets.current[i];
        const x = sx + (tx - sx) * t + o.x, y = sy + (ty - sy) * t + o.y;
        const r = sc.r + (tilt[i] - sc.r) * t + o.tilt;
        el.style.width = `${L.nw}px`; el.style.height = `${L.nh}px`;
        el.style.transform = `translate(${x - L.nw / 2}px, ${y - L.nh / 2}px) rotate(${r}deg)${i === drag ? " scale(1.06)" : ""}`;
        el.style.zIndex = i === drag ? "999" : String(zs[i] || 10 + n.k + (t > 0.5 ? n.ci : 0));
        o.tilt *= 0.9; // drag tilt settles back
      });
      CLUSTERS.forEach((_, ci) => {
        const c = L.clusterAt(ci), lab = labels.current[ci], lp = loops.current[ci];
        if (lab) { lab.style.left = `${c.x}px`; lab.style.top = `${c.y}px`; }
        if (lp) {
          const w = L.nw + (L.mobile ? 24 : 70), h = 46 + L.nh + 2 * (L.mobile ? L.nh * 0.6 : L.nh * 0.72) + (L.mobile ? 24 : 40);
          const x0 = c.x - w / 2, y0 = c.y - 14;
          // a hand-drawn loop: slightly wobbly rounded rectangle that overshoots its start
          lp.setAttribute("d", `M ${x0 + 30} ${y0 + 2} C ${x0 + w * 0.4} ${y0 - 6}, ${x0 + w - 20} ${y0 - 2}, ${x0 + w - 6} ${y0 + 22}
            C ${x0 + w + 4} ${y0 + h * 0.4}, ${x0 + w - 2} ${y0 + h - 30}, ${x0 + w - 26} ${y0 + h - 2}
            C ${x0 + w * 0.6} ${y0 + h + 6}, ${x0 + 30} ${y0 + h + 2}, ${x0 + 6} ${y0 + h - 22}
            C ${x0 - 6} ${y0 + h * 0.6}, ${x0 - 2} ${y0 + 34}, ${x0 + 18} ${y0 + 8} L ${x0 + 46} ${y0 - 4}`);
        }
      });
      const isSorted = p > 0.72;
      if (isSorted !== wasSorted) { wasSorted = isSorted; setSorted(isSorted); }
    };

    // dragging notes
    const local = (e: PointerEvent) => { const r = st.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const onDown = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest("[data-note-i]") as HTMLElement | null;
      if (!el) return;
      drag = Number(el.dataset.noteI);
      zs[drag] = ++zTop;
      last = local(e);
      try { st.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      e.preventDefault();
    };
    const onMove = (e: PointerEvent) => {
      if (drag < 0) return;
      const p = local(e), o = offsets.current[drag];
      o.x += p.x - last.x; o.y += p.y - last.y;
      o.tilt = clamp(o.tilt + (p.x - last.x) * 0.35, -14, 14); // tilts with your hand
      last = p;
      setMoved(true);
    };
    const onUp = () => { drag = -1; };

    layout();
    const onResize = () => { L = layout(); };
    window.addEventListener("resize", onResize);
    st.addEventListener("pointerdown", onDown);
    st.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    L = layout();
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      st.removeEventListener("pointerdown", onDown); st.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  // re-sort: notes glide back to their clusters
  const resort = () => {
    const start = offsets.current.map((o) => ({ ...o }));
    const t0 = performance.now(), dur = 700;
    const step = () => {
      const k = ease(clamp((performance.now() - t0) / dur, 0, 1));
      offsets.current.forEach((o, i) => { o.x = start[i].x * (1 - k); o.y = start[i].y * (1 - k); o.tilt = start[i].tilt * (1 - k); });
      if (k < 1) requestAnimationFrame(step); else setMoved(false);
    };
    requestAnimationFrame(step);
  };

  return (
    <section ref={section} className={s.section} id="about" aria-labelledby="think-title">
      <div ref={stage} className={`${s.stage} ${sorted ? s.isSorted : ""}`}>
        <header className={s.head}>
          <h2 id="think-title" className={s.title}>How I <em>think.</em></h2>
          <p className={s.desc}>
            Every project starts as a wall of sticky notes. <span>Scroll, and watch me sort it.</span>
          </p>
        </header>

        <svg className={s.loops} aria-hidden="true">
          {CLUSTERS.map((c, ci) => (
            <path key={c.label} ref={(el) => { loops.current[ci] = el; }} pathLength={1} style={{ transitionDelay: `${ci * 140}ms` }} />
          ))}
        </svg>

        {CLUSTERS.map((c, ci) => (
          <div key={c.label} ref={(el) => { labels.current[ci] = el; }} className={s.label} style={{ transitionDelay: `${200 + ci * 140}ms` }}>
            {c.label}
          </div>
        ))}

        {NOTES.map((n, i) => (
          <div key={n.text} ref={(el) => { notes.current[i] = el; }} data-note-i={i} className={s.note} style={{ background: n.tint }} aria-hidden="true">
            <p>{n.text}</p>
          </div>
        ))}

        <div className={s.foot}>
          <span className={s.count}>12 notes · 4 themes</span>
          <button type="button" className={`${s.resort} ${moved ? s.show : ""}`} onClick={resort}>Re-sort ↺</button>
          <span className={s.hint}>Drag the notes around</span>
        </div>

        {/* accessible version of the map */}
        <div className="sr-only">
          {CLUSTERS.map((c) => (
            <div key={c.label}><h3>{c.label}</h3><ul>{c.notes.map((t) => <li key={t}>{t}</li>)}</ul></div>
          ))}
        </div>
      </div>
    </section>
  );
}
