"use client";
import { useEffect, useRef, useState } from "react";
import s from "./Perspective.module.css";
import { ARTS, buildView } from "./halftone";

// ───────────────────────────────────────────────────────────────
//  §3 "Perspective" — an anamorphic halftone sculpture.
//  Thousands of ink dots float in 3D. From three exact camera angles they
//  resolve into a halftone artwork + word:
//    PEOPLE  · Leonardo's La Scapigliata (a face)
//    BEFORE  · an eye, drawn in code
//    PIXELS  · Michelangelo's Creation of Adam (two hands, almost touching)
//  Everywhere else they're dust that paints light trails as the camera swings.
// ───────────────────────────────────────────────────────────────

const WORDS = ["PEOPLE", "BEFORE", "PIXELS"];
const VIEWS: [number, number][] = [[0, 0.05], [(2 * Math.PI) / 3, -0.22], [(4 * Math.PI) / 3, 0.26]];

// DRAFT copy. Edit freely.
const COPY = [
  <>I start with the people. <span>Not the pixels, and not anyone&apos;s favourite colour.</span></>,
  <>Before a single screen, <span>I look closely: who it&apos;s for, and where it hurts.</span></>,
  <>Then the pixels get my full obsession, <span>right down to the moment someone touches them.</span></>,
  <>People before pixels. <span>Same idea, different perspective. It only clicks from the right angle, and so does every product.</span></>,
];

type V3 = [number, number, number];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

const D = 90, Q = 0.0034; // camera distance, angular size of one halftone cell
function camera(yaw: number, pitch: number, dist = D) {
  const C: V3 = [Math.sin(yaw) * Math.cos(pitch) * dist, Math.sin(pitch) * dist, Math.cos(yaw) * Math.cos(pitch) * dist];
  const f = norm([-C[0], -C[1], -C[2]]);
  const r = norm(cross(f, [0, 1, 0]));
  const u = cross(r, f);
  return { C, f, r, u };
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const hold = (f: number) => smooth(clamp((f - 0.26) / 0.56, 0, 1));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function Perspective() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const st = stage.current!, cv = canvas.current!, ctx = cv.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alive = true, raf = 0;
    let N = 0, PX = new Float32Array(0), PY = new Float32Array(0), PZ = new Float32Array(0), PR = new Float32Array(0), PW = new Uint8Array(0);
    let maxCols = 1, maxRows = 1;
    let W = 0, H = 0, F = 1, CY = 0, last = -1, orbit = 0, prevT = performance.now();
    const prevCam = { yaw: 0, pitch: 0, dist: 0 };
    const stops = [
      { yaw: VIEWS[0][0], pitch: VIEWS[0][1], dist: D },
      { yaw: VIEWS[1][0], pitch: VIEWS[1][1], dist: D },
      { yaw: VIEWS[2][0], pitch: VIEWS[2][1], dist: D },
      { yaw: VIEWS[2][0] + 0.9, pitch: 0.42, dist: 175 },
    ];

    // build the three halftone views, then scatter every dot along its camera ray
    (async () => {
      await (document.fonts?.ready ?? Promise.resolve());
      const fam = getComputedStyle(document.documentElement).getPropertyValue("--font-cond").trim() || "sans-serif";
      const cols = window.innerWidth < 760 ? 110 : 156;
      const views = await Promise.all(ARTS.map((a, i) => buildView(a, WORDS[i], fam, cols)));
      if (!alive) return;
      N = views.reduce((n, v) => n + v.dots.length, 0);
      PX = new Float32Array(N); PY = new Float32Array(N); PZ = new Float32Array(N); PR = new Float32Array(N); PW = new Uint8Array(N);
      maxCols = Math.max(...views.map((v) => v.cols)); maxRows = Math.max(...views.map((v) => v.rows));
      let seed = 7, k = 0;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      views.forEach((v, wi) => {
        const cam = camera(VIEWS[wi][0], VIEWS[wi][1]);
        for (const d of v.dots) {
          const z = D - 38 + rnd() * 76; // the anamorphic trick: random depth along the view ray
          const a = d.gx * Q, b = d.gy * Q;
          PX[k] = cam.C[0] + cam.f[0] * z + cam.r[0] * a * z + cam.u[0] * b * z;
          PY[k] = cam.C[1] + cam.f[1] * z + cam.r[1] * a * z + cam.u[1] * b * z;
          PZ[k] = cam.C[2] + cam.f[2] * z + cam.r[2] * a * z + cam.u[2] * b * z;
          PR[k] = Q * z * d.r; // world radius → projects to the halftone size from the right angle
          PW[k] = wi; k++;
        }
      });
      resize();
    })();

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = st.clientWidth; H = st.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const mobile = W < 760;
      F = Math.min((W * (mobile ? 0.86 : 0.5)) / (maxCols * Q), (H * (mobile ? 0.56 : 0.74)) / (maxRows * Q));
      CY = mobile ? H * 0.42 : H * 0.46;
      ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, W, H);
    }
    const progress = () => {
      const r = section.current!.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      return range > 0 ? clamp(-r.top / range, 0, 1) : 0; // guard: zero range during resize
    };

    // tone buckets: draw light → dark, one path each (fast with thousands of dots)
    const BUCKETS = 10;
    let bx = new Float32Array(0), by = new Float32Array(0), br = new Float32Array(0), bk = new Uint8Array(0), bc = new Uint8Array(0);

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!N) return;
      if (bx.length !== N) { bx = new Float32Array(N); by = new Float32Array(N); br = new Float32Array(N); bk = new Uint8Array(N); bc = new Uint8Array(N); }
      const n = stops.length - 1;
      const raw = progress() * n;
      const k = Math.min(Math.floor(raw), n - 1), t = reduce ? Math.round(raw - k) : hold(raw - k);
      const A = stops[k], B = stops[k + 1];
      const nowMs = performance.now(), dt = Math.min(0.05, (nowMs - prevT) / 1000);
      prevT = nowMs;
      if (k === n - 1 && !reduce) orbit += dt * 0.12 * t; else orbit *= 0.9;
      // no mouse parallax: the halftone needs pixel-perfect alignment to read
      const yaw = lerp(A.yaw, B.yaw, t) + orbit;
      const pitch = lerp(A.pitch, B.pitch, t);
      const dist = lerp(A.dist, B.dist, t);
      const cam = camera(yaw, pitch, dist);
      const focus = WORDS.map((_, wi) => {
        const dy = Math.atan2(Math.sin(yaw - VIEWS[wi][0]), Math.cos(yaw - VIEWS[wi][0]));
        return clamp(1 - Math.hypot(dy, pitch - VIEWS[wi][1]) / 0.3, 0, 1) * clamp(1 - (dist - D) / 40, 0, 1);
      }).map(smooth);
      const over = clamp((dist - D) / 60, 0, 1);

      // project
      const { C, f, r, u } = cam;
      for (let i = 0; i < N; i++) {
        const dx = PX[i] - C[0], dy = PY[i] - C[1], dz = PZ[i] - C[2];
        const z = dx * f[0] + dy * f[1] + dz * f[2];
        if (z < 4) { bk[i] = 255; continue; }
        const sx = W / 2 + ((dx * r[0] + dy * r[1] + dz * r[2]) / z) * F;
        const sy = CY - ((dx * u[0] + dy * u[1] + dz * u[2]) / z) * F;
        const fo = focus[PW[i]];
        // perf: skip off-screen dots, and thin the background dust to every other dot
        if (sx < -20 || sx > W + 20 || sy < -20 || sy > H + 20 || (fo < 0.05 && (i & 1))) { bk[i] = 255; continue; }
        const rad = (PR[i] / z) * F;
        const depthFade = clamp(1 - (z - 40) / 220, 0.2, 1);
        const dust = lerp(190 - depthFade * 70, 90 + (1 - depthFade) * 100, over);
        const g = lerp(dust, 10, fo);
        bx[i] = sx; by[i] = sy;
        br[i] = Math.max(0.7, lerp(Math.min(rad, lerp(1.1, 2.4, over)), rad, fo));
        bk[i] = Math.min(BUCKETS - 1, Math.floor(((255 - g) / 256) * BUCKETS));
        bc[i] = fo > 0.15 ? 1 : 0; // circles for the resolving image, squares for dust (cheaper)
      }

      // long-exposure trails while the camera moves; a clean redraw when it's still
      // (re-stamping still dots under a fade fattens them and muddies the halftone)
      const speed = Math.abs(yaw - prevCam.yaw) + Math.abs(pitch - prevCam.pitch) + Math.abs(dist - prevCam.dist) * 0.01;
      prevCam.yaw = yaw; prevCam.pitch = pitch; prevCam.dist = dist;
      ctx.fillStyle = reduce || speed < 0.0006 ? "#FFFFFF" : "rgba(255,255,255,0.24)";
      ctx.fillRect(0, 0, W, H);
      for (let b = 0; b < BUCKETS; b++) {
        const gray = Math.round(255 - ((b + 0.5) / BUCKETS) * 255);
        ctx.fillStyle = `rgb(${gray},${gray},${gray})`;
        ctx.beginPath();
        for (let i = 0; i < N; i++) {
          if (bk[i] !== b) continue;
          if (bc[i]) { ctx.moveTo(bx[i] + br[i], by[i]); ctx.arc(bx[i], by[i], br[i], 0, Math.PI * 2); }
          else ctx.rect(bx[i] - br[i], by[i] - br[i], br[i] * 2, br[i] * 2);
        }
        ctx.fill();
      }

      const stepNow = clamp(Math.round(k + t), 0, n);
      if (stepNow !== last) { last = stepNow; setStep(stepNow); }
    };


    resize();
    const ro = new ResizeObserver(resize); ro.observe(st);
    raf = requestAnimationFrame(frame);
    return () => {
      alive = false;
      cancelAnimationFrame(raf); ro.disconnect();
    };
  }, []);

  return (
    <section ref={section} className={s.section} id="about" aria-labelledby="persp-title">
      <div ref={stage} className={s.stage}>
        <canvas ref={canvas} className={s.canvas} role="img"
          aria-label="Thousands of floating ink dots that resolve, from three different angles, into a halftone face with the word PEOPLE, an eye with BEFORE, and two hands almost touching with PIXELS." />
        <header className={s.head}>
          <h2 id="persp-title" className={s.kicker}>How I <em>think</em></h2>
        </header>
        <div className={`${s.copy} ${step === COPY.length - 1 ? s.final : ""}`} key={step}>
          <p className={s.d}>{COPY[step]}</p>
        </div>
        <p className="sr-only">People before pixels.</p>
        <p className={s.credit}>Artworks: Leonardo da Vinci, <i>La Scapigliata</i> · Michelangelo, <i>The Creation of Adam</i> (public domain)</p>
      </div>
    </section>
  );
}
