"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./ThinkLine.module.css";
import { BUTTON, THINK_PATHS } from "./paths";
import { resample, type P } from "../one-line/shapes";

// ───────────────────────────────────────────────────────────────
//  §3 "How I think" — the hero's line returns and draws the idea:
//    PEOPLE  · two faces in profile, facing each other (Rubin's vase)
//    BEFORE  · a magnifying glass with a person inside the lens
//    PIXELS  · a laptop with a UI and a cursor clicking a button
//    finale  · the three people standing in front of a big screen: people before pixels
// ───────────────────────────────────────────────────────────────

const N = 1100;
// DRAFT copy. Edit freely.
const STEPS = [
  { word: "People.", desc: <>I start with the people. <span>The ones who&apos;ll actually use it, not the ones in the meeting room.</span></> },
  { word: "Before.", desc: <>Before a single screen, <span>I look closely at every user: what they need, and where it hurts.</span></> },
  { word: "Pixels.", desc: <>Then the pixels get my full obsession, <span>right down to the one button someone finally clicks.</span></> },
  { word: "People before pixels.", desc: <>Always in that order. <span>Every product starts and ends with a person.</span></>, final: true },
] as { word: string; desc: ReactNode; final?: boolean }[];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const hold = (f: number) => smooth(clamp((f - 0.22) / 0.56, 0, 1));

export default function ThinkLine() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sampler = useRef<SVGSVGElement>(null);
  const [step, setStep] = useState(0);
  const [btn, setBtn] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  useEffect(() => {
    const st = stage.current!, cv = canvas.current!, ctx = cv.getContext("2d")!;
    const svg = sampler.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paths = Array.from(svg.querySelectorAll("path"));
    let W = 0, H = 0, shapes: P[][] = [], raf = 0, last = -1;
    const off = new Float32Array(N * 2), vel = new Float32Array(N * 2);
    const ptr = { x: -9999, y: -9999, in: false };

    const build = () => {
      const mobile = W < 760;
      // drawings sit roughly between y 120 and 620 of their 1000×700 box, so we can scale them up a lot
      const k = mobile ? Math.min((W * 0.98) / 1000, (H * 0.58) / 700) : Math.min((W * 0.74) / 1000, (H * 0.82) / 700);
      const ox = W / 2 - 500 * k, oy = (mobile ? H * 0.42 : H * 0.465) - 370 * k;
      setBtn({ x: ox + BUTTON.x0 * k, y: oy + BUTTON.y0 * k, w: (BUTTON.x1 - BUTTON.x0) * k, h: (BUTTON.y1 - BUTTON.y0) * k });
      shapes = paths.map((p) => {
        const len = p.getTotalLength(), M = 1400, pts: P[] = [];
        for (let i = 0; i <= M; i++) {
          const q = p.getPointAtLength((i / M) * len);
          pts.push([ox + q.x * k, oy + q.y * k]);
        }
        // like the hero: the line always enters and leaves at the screen edges
        return resample([[-30, pts[0][1]], ...pts, [W + 30, pts[pts.length - 1][1]]], N);
      });
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = st.clientWidth; H = st.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };
    const progress = () => {
      const r = section.current!.getBoundingClientRect();
      const range = r.height - (section.current!.firstElementChild as HTMLElement).clientHeight;
      return range > 0 ? clamp(-r.top / range, 0, 1) : 0;
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!section.current) return; // leaving the page: elements are gone, the loop stops on cleanup
      if (!shapes.length) return;
      const n = shapes.length - 1;
      const raw = progress() * n;
      const i0 = Math.min(Math.floor(raw), n - 1), t = reduce ? Math.round(raw - i0) : hold(raw - i0);
      const A = shapes[i0], B = shapes[i0 + 1];
      const now = performance.now() / 1000;

      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "#0A0A0A"; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath();
      let px = 0, py = 0;
      for (let i = 0; i < N; i++) {
        const ix = i * 2, iy = ix + 1;
        const bx = A[i][0] + (B[i][0] - A[i][0]) * t, by = A[i][1] + (B[i][1] - A[i][1]) * t;
        // the pen pushes the line aside, and it springs back (same feel as the hero)
        if (!reduce && ptr.in) {
          const dx = bx + off[ix] - ptr.x, dy = by + off[iy] - ptr.y, d = Math.hypot(dx, dy);
          if (d < 80 && d > 0.01) { const f = Math.pow(1 - d / 80, 2) * 1.8; vel[ix] += (dx / d) * f; vel[iy] += (dy / d) * f; }
        }
        vel[ix] += -0.06 * off[ix] - 0.16 * vel[ix]; vel[iy] += -0.06 * off[iy] - 0.16 * vel[iy];
        off[ix] += vel[ix]; off[iy] += vel[iy];
        // a slow breath while it rests
        const breathe = reduce ? 0 : Math.sin(now * 0.8 + i * 0.03) * 0.8;
        const x = bx + off[ix], y = by + off[iy] + breathe;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2);
        px = x; py = y;
      }
      ctx.lineTo(px, py);
      ctx.stroke();

      const stepNow = clamp(Math.round(i0 + t), 0, n);
      if (stepNow !== last) { last = stepNow; setStep(stepNow); }
    };

    const onMove = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.in = true; };
    const onLeave = () => { ptr.in = false; };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(st);
    st.addEventListener("pointermove", onMove);
    st.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      st.removeEventListener("pointermove", onMove); st.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const cur = STEPS[step];
  return (
    <section ref={section} className={s.section} id="about" aria-labelledby="think-title">
      <div ref={stage} className={s.stage}>
        {/* hidden: the drawings we sample the line from */}
        <svg ref={sampler} className={s.sampler} aria-hidden="true" viewBox="0 0 1000 700">
          {THINK_PATHS.map((d, i) => <path key={i} d={d} />)}
        </svg>
        <canvas ref={canvas} className={s.canvas} role="img"
          aria-label="A single line draws a group of three people, then a magnifying glass over a user avatar, then a cursor clicking a Book a session button, then the three people standing in front of a big screen." />
        {btn && (
          <span className={`${s.btnLabel} ${step === 2 ? s.btnOn : ""}`} aria-hidden="true"
            style={{ left: btn.x, top: btn.y, width: btn.w, height: btn.h, fontSize: Math.max(18, btn.h * 0.3) }}>
            Book a session
          </span>
        )}
        <header className={s.head}>
          <h2 id="think-title" className={s.title}>How I <em>think.</em></h2>
        </header>
        <div className={`${s.copy} ${cur.final ? s.final : ""}`} key={step}>
          <p className={s.desc}>{cur.desc}</p>
          <p className={s.word}>{cur.word}</p>
        </div>
      </div>
    </section>
  );
}
