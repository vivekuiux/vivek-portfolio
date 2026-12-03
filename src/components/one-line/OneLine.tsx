"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import s from "./OneLine.module.css";
import { buildShapes, layoutFor, N, type Layout, type P } from "./shapes";

type Chapter = { n: string; label: string; top: ReactNode; bottom: ReactNode; desc: ReactNode; facts: [string, string][]; w: number; cta?: boolean };

// Copy is from Vivek's own story + resume. Edit freely.
const CH: Chapter[] = [
  {
    n: "00", label: "Hello", top: <>Vivek</>, bottom: <><em>Shitwal.</em></>, w: 2.2,
    desc: <>Engineer by degree. Designer by obsession. <span>I take tangled, complicated products and make them feel obvious.</span></>,
    facts: [["Role", "Senior UX Designer"], ["Based", "Gurgaon, IN"], ["Experience", "5 years"]],
  },
  {
    n: "01", label: "Engineer", top: <>Trained as</>, bottom: <>an <em>engineer.</em></>, w: 1.8,
    desc: <>Four years of engineering. <span>I learned how things fit together before I learned how they should feel.</span></>,
    facts: [["Degree", "B.Tech"], ["College", "CoT, Pantnagar"], ["Years", "2017 — 2021"]],
  },
  {
    n: "02", label: "College fests", top: <>Hooked on</>, bottom: <><em>posters.</em></>, w: 3.6,
    desc: <>I designed the posters for my college fests. <span>My first users were an entire campus, and they gave very honest feedback.</span></>,
    facts: [["Medium", "Posters"], ["Audience", "Whole campus"], ["Lesson", "Clarity wins"]],
  },
  {
    n: "03", label: "Self-taught", top: <>Taught</>, bottom: <>myself <em>UX.</em></>, w: 1.6,
    desc: <>In my final year I taught myself UI/UX, <span>fascinated by how one small change can shift how a person sees a product.</span></>,
    facts: [["Started", "Final year, 2021"], ["Trained at", "DesignBoat"], ["First role", "UI/UX, 2022"]],
  },
  {
    n: "04", label: "Now", top: <>Now designing</>, bottom: <>for <em>people.</em></>, w: 2.6, cta: true,
    desc: <>Five years of making complex products feel simple. <span>From building a design function from scratch to shaping enterprise products end to end.</span></>,
    facts: [["Now", "Truminds"], ["Since", "Mar 2024"], ["Focus", "Complex products"]],
  },
];

const INK = "#0A0A0A";
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
// Each chapter holds still for a while, then morphs (scroll "plateaus").
const hold = (f: number) => smooth(clamp((f - 0.22) / 0.56, 0, 1));

export default function OneLine() {
  const section = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pen = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const bgs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [penState, setPenState] = useState<"idle" | "near" | "grab">("idle");
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const lenis = reduce ? null : new Lenis({ autoRaf: true, lerp: 0.09, anchors: true });
    (window as unknown as { __lenis?: Lenis | null }).__lenis = lenis; // the footer uses it to glide back to the top

    const cv = canvas.current!, ctx = cv.getContext("2d")!;
    let L: Layout = layoutFor(1, 1), shapes: P[][] = [];
    const off = new Float32Array(N * 2), vel = new Float32Array(N * 2), base = new Float32Array(N * 2);
    const ptr = { x: -9999, y: -9999, inside: false, down: false, gx: 0, gy: 0 };
    let grab = -1, tiltX = 0, tiltY = 0, raf = 0, lastActive = -1, lastPen = "idle";

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = cv.clientWidth, H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      L = layoutFor(W, H);
      shapes = buildShapes(L);
    };

    const progress = () => {
      const r = section.current!.getBoundingClientRect();
      return clamp(-r.top / (r.height - (section.current!.firstElementChild as HTMLElement).clientHeight), 0, 1);
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!section.current) return; // leaving the page: elements are gone, the loop stops on cleanup
      const c = progress() * (CH.length - 1);
      const i0 = Math.min(Math.floor(c), CH.length - 2), t = hold(c - i0);
      const A = shapes[i0], B = shapes[i0 + 1];
      if (!A || !B) return;

      // chapter + faint pattern flood from the shape's centre
      const act = t > 0.5 ? i0 + 1 : i0;
      if (act !== lastActive) { lastActive = act; setActive(act); }
      bgs.current.forEach((el, k) => {
        if (!el) return;
        if (k === i0) { el.style.visibility = "visible"; el.style.clipPath = "none"; el.style.opacity = String(1 - t); }
        else if (k === i0 + 1) { el.style.visibility = t > 0 ? "visible" : "hidden"; el.style.opacity = "1"; el.style.clipPath = `circle(${(t * 150).toFixed(2)}% at ${L.cx}px ${L.cy}px)`; }
        else el.style.visibility = "hidden";
      });

      // the opening knot is alive: it slowly breathes until you scroll
      const idle = reduce ? 0 : Math.max(0, 1 - c * 1.4) * 7, now = performance.now() / 1000;
      for (let i = 0; i < N; i++) {
        const w = idle ? Math.sin(Math.PI * (i / N)) * idle : 0;
        base[i * 2] = A[i][0] + (B[i][0] - A[i][0]) * t + (w ? Math.sin(now * 0.9 + i * 0.045) * w : 0);
        base[i * 2 + 1] = A[i][1] + (B[i][1] - A[i][1]) * t + (w ? Math.cos(now * 0.7 + i * 0.038) * w : 0);
      }

      // physics: springs + pen repulsion + grab
      let nearest = 1e9, nearestI = -1;
      for (let i = 0; i < N; i++) {
        const ix = i * 2, iy = ix + 1;
        const x = base[ix] + off[ix], y = base[iy] + off[iy];
        const dx = x - ptr.x, dy = y - ptr.y, d = Math.hypot(dx, dy);
        if (d < nearest) { nearest = d; nearestI = i; }
        if (grab < 0 && ptr.inside && d < 90 && d > 0.01 && !reduce) {
          const f = Math.pow(1 - d / 90, 2) * 2.2;
          vel[ix] += (dx / d) * f; vel[iy] += (dy / d) * f;
        }
        vel[ix] += -0.06 * off[ix] - 0.16 * vel[ix];
        vel[iy] += -0.06 * off[iy] - 0.16 * vel[iy];
      }
      if (grab >= 0) {
        const tx = ptr.x - base[grab * 2], ty = ptr.y - base[grab * 2 + 1], sig = 70;
        for (let i = Math.max(0, grab - 220); i < Math.min(N, grab + 220); i++) {
          const w = Math.exp(-(((i - grab) / sig) ** 2));
          off[i * 2] += (tx * w - off[i * 2]) * 0.3 * w;
          off[i * 2 + 1] += (ty * w - off[i * 2 + 1]) * 0.3 * w;
          vel[i * 2] *= 1 - w; vel[i * 2 + 1] *= 1 - w;
        }
      }
      if (reduce) { off.fill(0); vel.fill(0); }
      for (let i = 0; i < N * 2; i++) off[i] += vel[i];

      // pulling tilts the whole scene in 3D
      let tx = 0, ty = 0;
      if (grab >= 0) {
        ty = clamp(((ptr.x - ptr.gx) / L.W) * 46, -22, 22);
        tx = clamp((-(ptr.y - ptr.gy) / L.H) * 36, -16, 16);
      } else if (ptr.inside && !L.mobile) {
        ty = (ptr.x / L.W - 0.5) * 3; tx = -(ptr.y / L.H - 0.5) * 2;
      }
      tiltX += (tx - tiltX) * 0.12; tiltY += (ty - tiltY) * 0.12;
      if (scene.current && !reduce) scene.current.style.transform = `perspective(1400px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
      if (readout.current) readout.current.textContent = `tilt ${tiltY >= 0 ? "+" : "−"}${Math.abs(tiltY).toFixed(1)}° ${tiltX >= 0 ? "+" : "−"}${Math.abs(tiltX).toFixed(1)}°`;

      // draw
      ctx.clearRect(0, 0, L.W, L.H);
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.strokeStyle = INK;
      ctx.lineWidth = CH[i0].w + (CH[i0 + 1].w - CH[i0].w) * t;
      ctx.beginPath();
      ctx.moveTo(base[0] + off[0], base[1] + off[1]);
      for (let i = 1; i < N - 1; i++) {
        const x = base[i * 2] + off[i * 2], y = base[i * 2 + 1] + off[i * 2 + 1];
        const nx = base[(i + 1) * 2] + off[(i + 1) * 2], ny = base[(i + 1) * 2 + 1] + off[(i + 1) * 2 + 1];
        ctx.quadraticCurveTo(x, y, (x + nx) / 2, (y + ny) / 2);
      }
      ctx.stroke();

      const st = grab >= 0 ? "grab" : nearest < 26 ? "near" : "idle";
      if (st !== lastPen) { lastPen = st; setPenState(st); }
      if (pen.current) pen.current.style.transform = `translate(${ptr.x}px, ${ptr.y}px)`;
      if (ptr.down && grab < 0 && nearestI >= 0 && nearest < 26) grab = nearestI;
    };

    const local = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const onMove = (e: PointerEvent) => { const p = local(e); ptr.x = p.x; ptr.y = p.y; ptr.inside = true; };
    const onDown = (e: PointerEvent) => { const p = local(e); Object.assign(ptr, { x: p.x, y: p.y, gx: p.x, gy: p.y, down: true, inside: true }); };
    const onUp = () => { ptr.down = false; grab = -1; };
    const onLeave = () => { ptr.inside = false; ptr.down = false; grab = -1; ptr.x = ptr.y = -9999; };

    resize();
    const ro = new ResizeObserver(resize); ro.observe(cv);
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    cv.addEventListener("pointerleave", onLeave);
    cv.addEventListener("pointercancel", onUp);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); lenis?.destroy();
      cv.removeEventListener("pointermove", onMove); cv.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp); cv.removeEventListener("pointerleave", onLeave); cv.removeEventListener("pointercancel", onUp);
    };
  }, []);

  const ch = CH[active];
  return (
    <>
      <section ref={section} className={s.section} aria-label="Vivek's story">
        <div className={s.stage}>
          {CH.map((_, k) => (
            <div key={k} ref={(el) => { bgs.current[k] = el; }} className={`${s.bg} ${s[`bg${k}`]}`} aria-hidden="true" />
          ))}

          {/* header bar */}
          <header className={s.bar}>
            <a className={s.name} href="#top">Vivek Shitwal</a>
            <span className={s.barRight}>
              <span className={s.meta}>{ch.n} — {ch.label}</span>
              <a className={s.resume} href="/resume">Resume</a>
            </span>
          </header>

          <div ref={scene} className={s.scene}>
            <canvas ref={canvas} className={s.canvas} role="img"
              aria-label="A drawn line that changes shape as you scroll: a tangled knot, a gear, a poster starburst, a phone wireframe and a cursor arrow. You can grab it and pull it." />
            {CH.map((c, k) => (
              <div key={k} className={`${s.chapter} ${k === active ? s.on : ""}`} aria-hidden={k !== active}>
                <h2 className={s.words}>
                  <span className={s.top}>{c.top}</span>
                  <span className={s.bottom}>{c.bottom}</span>
                </h2>
                <p className={s.desc}>{c.desc}</p>
                <dl className={s.facts}>
                  {c.facts.map(([fk, fv]) => (<div key={fk}><dt>{fk}</dt><dd>{fv}</dd></div>))}
                </dl>
              </div>
            ))}
          </div>

          {/* caption row */}
          <footer className={s.foot}>
            <span className={s.clock}><i className={s.live} />Gurgaon, IN — {time} IST</span>
            {ch.cta ? <a className={s.cta} href="#work">See the work ↓</a> : <span className={s.scroll}>Scroll ↓</span>}
          </footer>

          <div ref={pen} className={`${s.pen} ${s[penState]}`} aria-hidden="true">
            <i />
            <span className={s.penLabel}>{penState === "near" ? "grab" : ""}</span>
            <span ref={readout} className={s.readout} />
          </div>
        </div>
      </section>
    </>
  );
}
