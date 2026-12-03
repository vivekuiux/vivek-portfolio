"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import s from "./Clothesline.module.css";
import { GlassArtCover, IotCover, NetworkCover, WellnessCover } from "./Covers";

// ───────────────────────────────────────────────────────────────
//  §2 (option B) "The Clothesline" — the hero's line becomes a
//  clothesline; projects hang on it as prints and swing with
//  real pendulum physics. Scroll = wind. Drag to pull. Click to open the case study.
// ───────────────────────────────────────────────────────────────

type Shot = { src: string; mat: string; w: string; x: string; y: string };
type Print = { slug?: string; title: string; domain: string; year: string; shot?: Shot; live?: ReactNode; img?: string };



const PRINTS: Print[] = [
  { slug: "enterprise-networks", title: "Visualizing Enterprise Networks", domain: "Enterprise SaaS", year: "2025", live: <NetworkCover /> },
  { slug: "control-tower", title: "AI + IoT Control Tower", domain: "AI + IoT platform", year: "2026", live: <IotCover /> },
  { slug: "ios-glass-migration", title: "iOS Glass Migration", domain: "iOS · Design systems", year: "2026", live: <GlassArtCover /> },
  { slug: "digital-wellness", title: "Digital Wellness Experience", domain: "Healthcare", year: "2023 — 24", live: <WellnessCover /> },
];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export default function Clothesline() {
  const router = useRouter();
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  const open = (i: number) => {
    const pr = PRINTS[i];
    if (pr.slug) router.push(`/work/${pr.slug}`);
    else window.location.href = "mailto:viveksheetwal2000@gmail.com";
  };
  const openRef = useRef(open);
  useEffect(() => { openRef.current = open; });

  useEffect(() => {
    const open = (i: number) => openRef.current(i);
    const st = stage.current!, tr = track.current!, cv = canvas.current!, ctx = cv.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = PRINTS.length;
    const th = new Float32Array(n), om = new Float32Array(n), pull = new Float32Array(n), pullV = new Float32Array(n);
    const ptr = { x: -9999, y: -9999, in: false };
    let drag = -1, downAt = { x: 0, y: 0, t: 0 }, raf = 0, lastP = 0, W = 0, H = 0, dpr = 1;

    const geo = () => {
      const mobile = W < 760;
      const cw = mobile ? 230 : 330, gap = mobile ? 70 : 150, lineY = mobile ? H * 0.3 : H * 0.34;
      const startX = mobile ? W * 0.5 : W * 0.42;
      const xs = PRINTS.map((_, i) => startX + i * (cw + gap)); // pin x in track space
      const trackW = xs[n - 1] + (mobile ? W * 0.5 : W * 0.5);
      return { mobile, cw, gap, lineY, xs, trackW };
    };
    let G = geo();

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = st.clientWidth; H = st.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      G = geo();
      tr.style.width = `${G.trackW}px`;
      cards.current.forEach((c, i) => {
        if (!c) return;
        c.style.left = `${G.xs[i] - G.cw / 2}px`;
        c.style.width = `${G.cw}px`;
      });
    };

    const progress = () => {
      const r = section.current!.getBoundingClientRect();
      return clamp(-r.top / (r.height - (section.current!.firstElementChild as HTMLElement).clientHeight), 0, 1);
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!section.current) return; // leaving the page: elements are gone, the loop stops on cleanup
      const p = progress();
      const shift = -p * Math.max(0, G.trackW - W);
      tr.style.transform = `translate3d(${shift}px, 0, 0)`;
      const wind = reduce ? 0 : clamp((p - lastP) * 40, -0.6, 0.6); // scroll speed becomes wind
      lastP = p;

      for (let i = 0; i < n; i++) {
        const px = G.xs[i] + shift, py = G.lineY + 8 + pull[i];
        if (i === drag) {
          const want = clamp(Math.atan2(ptr.x - px, Math.max(40, ptr.y - py)) * -1, -1.1, 1.1);
          const prev = th[i];
          th[i] += (want - th[i]) * 0.35;
          om[i] = th[i] - prev;
          const dist = Math.hypot(ptr.x - px, ptr.y - py);
          pull[i] += (clamp(dist - G.cw * 0.9, 0, 140) - pull[i]) * 0.3;
          pullV[i] = 0;
        } else {
          let torque = -th[i] * 0.028 - om[i] * 0.05 - wind * 0.022;
          // prints lean towards a nearby cursor, as if they noticed you
          if (ptr.in && drag < 0 && !reduce) {
            const dx = ptr.x - px, dy = ptr.y - py;
            if (Math.abs(dx) < G.cw * 1.1 && dy > -60 && dy < G.cw * 1.6) torque += -(dx / (G.cw * 1.1)) * 0.006;
          }
          om[i] += torque;
          th[i] = reduce ? 0 : clamp(th[i] + om[i], -0.55, 0.55);
          pullV[i] += -pull[i] * 0.12 - pullV[i] * 0.18; // the string springs back
          pull[i] += pullV[i];
        }
        const c = cards.current[i];
        if (c) {
          c.style.top = `${G.lineY + 8 + pull[i]}px`;
          c.style.transform = `rotate(${th[i]}rad)${i === drag ? " scale(1.03)" : ""}`;
          const sx = Math.sin(th[i]) * 26 + 14;
          c.style.setProperty("--sx", `${sx.toFixed(1)}px`);
          // covers off screen stop animating, so phones have less to do while scrolling
          const off = px + G.cw < -40 || px - G.cw > W + 40;
          if (off !== (c.dataset.off === "1")) c.dataset.off = off ? "1" : "0";
        }
      }

      // the line: sags between pegs, dips where a print is pulled
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "#0A0A0A"; ctx.lineWidth = 1.6; ctx.lineCap = "round";
      const pts = [{ x: -20, y: G.lineY - 14 }, ...G.xs.map((x, i) => ({ x: x + shift, y: G.lineY + 8 + pull[i] })), { x: G.trackW + shift + 40, y: G.lineY - 14 }];
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i], span = Math.abs(b.x - a.x);
        ctx.quadraticCurveTo((a.x + b.x) / 2, Math.max(a.y, b.y) + span * 0.06, b.x, b.y);
      }
      ctx.stroke();
    };

    const local = (e: PointerEvent) => { const r = st.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const onMove = (e: PointerEvent) => { const p = local(e); ptr.x = p.x; ptr.y = p.y; ptr.in = true; };
    const onLeave = () => { ptr.in = false; };
    // Mouse: drag to swing, click to open. Touch: the page scrolls as normal; a quick tap opens.
    let tap = -1;
    const onDown = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest("[data-print]") as HTMLElement | null;
      if (!el) return;
      const p = local(e); ptr.x = p.x; ptr.y = p.y;
      downAt = { x: p.x, y: p.y, t: performance.now() };
      if (e.pointerType !== "mouse") { tap = Number(el.dataset.print); return; }
      drag = Number(el.dataset.print);
      try { st.setPointerCapture(e.pointerId); } catch { /* pointer already released */ }
    };
    const onUp = (e: PointerEvent) => {
      const p = local(e);
      const quick = Math.hypot(p.x - downAt.x, p.y - downAt.y) < 10 && performance.now() - downAt.t < 450;
      if (tap >= 0) { const i = tap; tap = -1; if (quick) open(i); return; }
      if (drag < 0) return;
      const i = drag;
      drag = -1;
      if (quick) open(i); // a click opens the case study
    };
    const onCancel = () => { tap = -1; }; // the browser took the touch for scrolling

    resize();
    const ro = new ResizeObserver(resize); ro.observe(st);
    st.addEventListener("pointermove", onMove);
    st.addEventListener("pointerleave", onLeave);
    st.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      st.removeEventListener("pointermove", onMove); st.removeEventListener("pointerleave", onLeave);
      st.removeEventListener("pointerdown", onDown); window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
    };
  }, []);

  return (
    <section ref={section} className={s.section} id="work" aria-labelledby="line-title">
      <div ref={stage} className={s.stage}>
        <header className={s.head}>
          <h2 id="line-title" className={s.title}>Hung on <em>the line.</em></h2>
          <div className={s.facts}>
            <p>Four projects, one line.</p>
          </div>
        </header>

        <canvas ref={canvas} className={s.canvas} aria-hidden="true" />
        <div ref={track} className={s.track}>
          {PRINTS.map((pr, i) => (
            <div
              key={pr.title}
              ref={(el) => { cards.current[i] = el; }}
              data-print={i}
              className={`${s.print} ${pr.shot || pr.live || pr.img ? "" : s.blank}`}
              role="link"
              tabIndex={0}
              aria-label={pr.slug ? `${pr.title}. Open case study` : "Open slot. Email me"}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); } }}
            >
              <span className={s.peg} aria-hidden="true"><i /><i /></span>
              <div className={s.paper}>
                {pr.shot ? (
                  <div className={s.cover} style={{ background: pr.shot.mat }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={pr.shot.src} alt="" draggable={false} style={{ width: pr.shot.w, left: pr.shot.x, top: pr.shot.y }} />
                  </div>
                ) : pr.live ? (
                  <div className={`${s.cover} ${s.coverLive}`}>{pr.live}</div>
                ) : pr.img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={pr.img} alt="" draggable={false} />
                ) : (
                  <div className={s.empty}><span>+</span></div>
                )}
                <div className={s.label}>
                  <b>{pr.title}</b>
                  <span>{pr.domain} · {pr.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
