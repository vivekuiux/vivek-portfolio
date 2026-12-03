"use client";
import { useEffect, useRef } from "react";
import { Email, FooterBar } from "./shared";
import s from "./Footer.module.css";

// ───────────────────────────────────────────────────────────────
//  Footer · Option B — "Signed"
//  The line becomes a signature line across the page, and the pen
//  signs "Vivek" on it as you reach the end, with ink that's thicker
//  on the down-strokes. Click the signature to watch it sign again.
// ───────────────────────────────────────────────────────────────

type Pt = [number, number];
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

// "Vivek" as one cursive stroke that ends by running down onto the line. Box: x 0–720, the line is y = 250.
const SIG: Pt[] = [
  [46, 58], [52, 44], [64, 36], [74, 44], // a small entry hook at the top of the V
  [84, 100], [102, 170], [114, 204], [124, 206], [134, 190], [152, 130], [172, 72], [188, 44], [202, 36], [212, 44], [206, 58], [194, 60], // V
  [218, 84], [244, 116], [264, 138], [262, 165], // across into the i [262, 195], [272, 206], [286, 204], // i
  [298, 184], [308, 156], [314, 138], [322, 170], [332, 204], [342, 206], [352, 190], [362, 160], [370, 140], [380, 134], [384, 144], [374, 150], // v
  [388, 168], [406, 172], [426, 162], [436, 148], [430, 136], [414, 138], [402, 156], [402, 184], [416, 204], [440, 208], [462, 198], // e
  [478, 176], [494, 128], [506, 72], [512, 40], [506, 26], [494, 30], [488, 60], [488, 120], [486, 170], [484, 206], // k stem (with a loop at the top)
  [488, 186], [500, 166], [520, 152], [538, 150], [542, 162], [530, 174], [506, 180], // k bowl
  [522, 188], [538, 204], [556, 210], [576, 204], // k leg
  [600, 214], [630, 236], [670, 248], [720, 250], // back down onto the line
];
const DOT: Pt = [268, 104]; // the dot on the i, added last like a real signature

// smooth the control points into a dense stroke (Catmull-Rom)
function spline(c: Pt[], per = 14): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < c.length - 1; i++) {
    const p0 = c[Math.max(0, i - 1)], p1 = c[i], p2 = c[i + 1], p3 = c[Math.min(c.length - 1, i + 2)];
    for (let j = 0; j < per; j++) {
      const t = j / per, t2 = t * t, t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  out.push(c[c.length - 1]);
  return out;
}
const STROKE = spline(SIG);

export default function FooterSign() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const block = useRef<HTMLDivElement>(null);
  const mail = useRef<HTMLDivElement>(null);
  const replay = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sec = section.current!, cv = canvas.current!, ctx = cv.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, raf = 0, k = 1, ox = 0, oy = 0, yB = 0;
    let replayFrom = -1; // time the replay started, or -1

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = sec.clientWidth; H = sec.clientHeight;
      const mobile = W < 760;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      yB = H * (mobile ? 0.6 : 0.64);
      k = mobile ? (W * 0.92) / 600 : Math.min((W * 0.5) / 600, (H * 0.4) / 230);
      ox = (mobile ? W * 0.5 : W * 0.56) - 300 * k; oy = yB - 250 * k;
      block.current!.style.top = `${yB + 16}px`;
      mail.current!.style.top = `${yB + (mobile ? 86 : 16)}px`;
      Object.assign(replay.current!.style, { left: `${ox + 40 * k}px`, top: `${oy + 20 * k}px`, width: `${560 * k}px`, height: `${210 * k}px` });
    };
    const progress = () => {
      const r = sec.getBoundingClientRect();
      return clamp((window.innerHeight - r.top) / r.height, 0, 1);
    };
    const at = (p: Pt): Pt => [ox + p[0] * k, oy + p[1] * k];

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const now = performance.now();
      let q = reduce ? (progress() > 0.5 ? 1 : 0) : clamp((progress() - 0.35) / 0.55, 0, 1);
      if (replayFrom >= 0) {
        const t = (now - replayFrom) / 2600;
        if (t >= 1) replayFrom = -1; else q = Math.min(q, t);
      }
      q = smooth(q);

      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = ctx.fillStyle = "#0A0A0A"; ctx.lineCap = "round"; ctx.lineJoin = "round";
      // the signature line, edge to edge
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-10, yB); ctx.lineTo(W + 10, yB); ctx.stroke();

      // the signature, written up to q, with ink that swells on the down-strokes
      const n = Math.floor(q * (STROKE.length - 1));
      const base = clamp(3.4 * k, 2.2, 4.6);
      let prev = at(STROKE[0]);
      for (let i = 1; i <= n; i++) {
        const cur = at(STROKE[i]);
        const dx = cur[0] - prev[0], dy = cur[1] - prev[1], len = Math.hypot(dx, dy) || 1;
        ctx.lineWidth = base * (0.42 + 0.9 * clamp(dy / len, 0, 1));
        ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(cur[0], cur[1]); ctx.stroke();
        prev = cur;
      }
      // the pen tip while it's writing
      if (q > 0 && q < 1) { ctx.beginPath(); ctx.arc(prev[0], prev[1], base * 0.9, 0, Math.PI * 2); ctx.fill(); }
      // and the dot on the i, last
      if (q >= 0.999) {
        const d = at(DOT);
        ctx.beginPath(); ctx.arc(d[0], d[1], base * 1.05, 0, Math.PI * 2); ctx.fill();
      }
    };

    const onReplay = () => { replayFrom = performance.now(); };
    const rp = replay.current!;
    resize();
    const ro = new ResizeObserver(resize); ro.observe(sec);
    rp.addEventListener("click", onReplay);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); rp.removeEventListener("click", onReplay); };
  }, []);

  return (
    <footer ref={section} className={s.section} id="contact" aria-labelledby="foot-title">
      <canvas ref={canvas} className={s.canvas} role="img" aria-label="A handwritten signature, Vivek, signed on a line across the page." />
      <h2 id="foot-title" className={s.title}>Let&apos;s make something <em>together.</em></h2>
      <button ref={replay} type="button" className={s.replay} aria-label="Sign it again" />
      <div ref={block} className={s.signBlock}>
        <span>Vivek Shitwal</span>
        <span>Senior UX Designer · Gurgaon</span>
      </div>
      <div ref={mail} className={`${s.email} ${s.signEmail}`}><Email /></div>
      <FooterBar />
    </footer>
  );
}
