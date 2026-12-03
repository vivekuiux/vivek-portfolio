"use client";
import { useEffect, useRef } from "react";
import { resample, type P } from "../one-line/shapes";
import { Email, FooterBar, toTop } from "./shared";
import s from "./Footer.module.css";

// ───────────────────────────────────────────────────────────────
//  Footer · Option A — "Full circle"
//  The line that opened the site as a tangled knot comes back, runs
//  under the email like an underline, and ties the same knot again.
//  Its loose end has a tag: pull it and the knot comes undone and the
//  page glides back to the top.
// ───────────────────────────────────────────────────────────────

const N = 900;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const seg = (a: P, b: P, n = 24): P[] => Array.from({ length: n }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);

export default function FooterKnot() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const mail = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sec = section.current!, cv = canvas.current!, ctx = cv.getContext("2d")!, tg = tag.current!, em = mail.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, raf = 0, mobile = false;
    let yL = 0, xE = 0, kx = 0, ky = 0, R = 0;
    const rest: P = [0, 0], tail: P = [0, 0];
    let untie = 0, drag = false, moved = 0, away = false;
    const off = new Float32Array(N * 2), vel = new Float32Array(N * 2);
    const ptr = { x: -9999, y: -9999, in: false };

    // the hero's knot, centred on (kx, ky)
    const f = (t: number): P => [
      kx + R * (Math.sin(3 * t) * 0.62 + Math.sin(7 * t + 1.1) * 0.3 + Math.cos(2 * t) * 0.18),
      ky + R * (Math.cos(4 * t + 0.4) * 0.6 + Math.cos(9 * t) * 0.22 + Math.sin(t) * 0.2),
    ];
    const knot = (end: P): P[] => {
      const t0 = -Math.PI / 2, n = 700, pts: P[] = [];
      for (let i = 0; i <= n; i++) pts.push(f(t0 + (Math.PI * 2 * i) / n));
      // desktop: in from the left, under the email, then up into the knot.
      // phone: the email fills the width, so the line comes in from the right instead.
      const a: P = mobile ? [1.05 * W, yL] : [-0.05 * W, yL], b: P = mobile ? [W * 0.025, yL] : [xE + 40, yL];
      const up: P[] = mobile ? seg(b, [W * 0.025, ky + R * 0.9], 30) : []; // phone: up the left edge, clear of the email
      const from = mobile ? ([W * 0.025, ky + R * 0.9] as P) : b;
      return resample([...seg(a, b, 40), ...up, ...seg(from, pts[0], 40), ...pts, ...seg(pts[n], end, 30), end], N);
    };
    const straight = (end: P): P[] => resample([[mobile ? 1.05 * W : -0.05 * W, yL], [end[0], yL], end], N);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = sec.clientWidth; H = sec.clientHeight; mobile = W < 760;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      em.style.top = `${H * (mobile ? 0.72 : 0.58)}px`;
      const sr = sec.getBoundingClientRect(), b = em.querySelector("button")!.getBoundingClientRect();
      yL = b.bottom - sr.top + 10; xE = b.right - sr.left;
      if (mobile) { kx = W * 0.5; ky = H * 0.44; R = W * 0.24; rest[0] = W * 0.66; rest[1] = H * 0.6; }
      else { kx = W * 0.73; ky = H * 0.42; R = Math.min(W * 0.15, H * 0.25); rest[0] = kx + R * 0.15; rest[1] = H * 0.74; }
      if (!drag) { tail[0] = rest[0]; tail[1] = rest[1]; }
    };
    const progress = () => {
      const r = sec.getBoundingClientRect();
      return clamp((window.innerHeight - r.top) / r.height, 0, 1);
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const p = progress();
      if (away && p < 0.15) { away = false; untie = 0; } // back home: ready to tie again
      if (!drag && !away) {
        tail[0] += (rest[0] - tail[0]) * 0.14; tail[1] += (rest[1] - tail[1]) * 0.14; // the loose end springs back
        untie = clamp(Math.hypot(tail[0] - rest[0], tail[1] - rest[1]) / 240, 0, 1);
      }
      if (away) untie = Math.min(1, untie + 0.04);
      const tie = (reduce ? (p > 0.5 ? 1 : 0) : smooth(clamp((p - 0.3) / 0.6, 0, 1))) * (1 - smooth(untie));
      const A = straight(tail), B = knot(tail);

      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "#0A0A0A"; ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath();
      let px = 0, py = 0;
      for (let i = 0; i < N; i++) {
        const ix = i * 2, iy = ix + 1;
        const bx = A[i][0] + (B[i][0] - A[i][0]) * tie, by = A[i][1] + (B[i][1] - A[i][1]) * tie;
        if (!reduce && ptr.in && !drag) {
          const dx = bx + off[ix] - ptr.x, dy = by + off[iy] - ptr.y, d = Math.hypot(dx, dy);
          if (d < 70 && d > 0.01) { const k = Math.pow(1 - d / 70, 2) * 1.6; vel[ix] += (dx / d) * k; vel[iy] += (dy / d) * k; }
        }
        vel[ix] += -0.06 * off[ix] - 0.16 * vel[ix]; vel[iy] += -0.06 * off[iy] - 0.16 * vel[iy];
        off[ix] += vel[ix]; off[iy] += vel[iy];
        const x = bx + off[ix], y = by + off[iy];
        if (i === 0) ctx.moveTo(x, y); else ctx.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2);
        px = x; py = y;
      }
      ctx.lineTo(px, py); ctx.stroke();
      // a small ring where the tag hangs
      ctx.beginPath(); ctx.arc(tail[0], tail[1] + 5, 5, 0, Math.PI * 2); ctx.lineWidth = 2; ctx.stroke();
      tg.style.transform = `translate(${tail[0]}px, ${tail[1] + 10}px) translateX(-50%)`;
    };

    const local = (e: PointerEvent): P => { const r = sec.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const release = () => { away = true; toTop(); };
    const onDown = (e: PointerEvent) => { drag = true; moved = 0; tg.setPointerCapture(e.pointerId); e.preventDefault(); };
    const onMove = (e: PointerEvent) => {
      const [x, y] = local(e); ptr.x = x; ptr.y = y; ptr.in = true;
      if (!drag) return;
      moved += Math.abs(e.movementX) + Math.abs(e.movementY);
      tail[0] = x; tail[1] = y - 14;
      untie = clamp(Math.hypot(tail[0] - rest[0], tail[1] - rest[1]) / 240, 0, 1);
    };
    const onUp = () => {
      if (!drag) return;
      drag = false;
      if (moved < 6 || untie > 0.5) release(); // a click, or pulled far enough
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); release(); } };
    const onLeave = () => { ptr.in = false; };

    resize();
    const ro = new ResizeObserver(resize); ro.observe(sec);
    tg.addEventListener("pointerdown", onDown); tg.addEventListener("keydown", onKey);
    sec.addEventListener("pointermove", onMove); sec.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerup", onUp);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      tg.removeEventListener("pointerdown", onDown); tg.removeEventListener("keydown", onKey);
      sec.removeEventListener("pointermove", onMove); sec.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <footer ref={section} className={s.section} id="contact" aria-labelledby="foot-title">
      <canvas ref={canvas} className={s.canvas} aria-hidden="true" />
      <h2 id="foot-title" className={s.title}>Let&apos;s make something <em>together.</em></h2>
      <div ref={mail} className={`${s.email} ${s.knotEmail}`}><Email /></div>
      <button ref={tag} type="button" className={s.tag} aria-label="Back to the top">Pull to go back up ↑</button>
      <FooterBar />
    </footer>
  );
}
