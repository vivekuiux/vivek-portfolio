"use client";
import { useEffect, useRef, type ReactNode } from "react";
import s from "./PhotoTunnel.module.css";

// ───────────────────────────────────────────────────────────────
//  §4 "Behind the pixels" — scroll flies a camera through a 3D tunnel
//  of photos. The hero's line threads from photo to photo, and giant
//  chapter titles float in space for you to fly through.
//
//  PLACEHOLDERS: set `src` on a photo (e.g. "/me/01.jpg" in /public) and
//  edit `caption` / chapter text below. Everything else adapts.
// ───────────────────────────────────────────────────────────────

type Ratio = "portrait" | "landscape" | "square";
type Photo = { src?: string; caption: string; ratio: Ratio; pos?: string };
type Chapter = { title: ReactNode; sub: string; photos: Photo[] };

const ph = (n: number, caption: string, ratio: Ratio, pos?: string): Photo => ({ src: `/me/${String(n).padStart(2, "0")}.webp`, caption, ratio, pos });

// DRAFT captions. Edit freely. `pos` keeps faces in frame when a photo is cropped.
const CHAPTERS: Chapter[] = [
  {
    title: <>Where I <em>come from.</em></>, sub: "Haridwar, then four years of engineering in Pantnagar.",
    photos: [
      ph(1, "Haridwar. Where I grew up.", "landscape"),
      ph(2, "Junkyard Wars at college. Meet the minion.", "portrait", "50% 30%"),
      ph(3, "Accolade 2019, our college fest in Pantnagar.", "landscape"),
      ph(4, "The Accolade banner. 20–21 April, 2019.", "landscape"),
    ],
  },
  {
    title: <>The people I <em>work with.</em></>, sub: "Good products come from good teams.",
    photos: [
      ph(5, "The team.", "landscape"),
      ph(6, "A night out with the team.", "landscape"),
      ph(7, "At my desk, deep in network maps.", "portrait", "50% 40%"),
      ph(8, "Diwali at the office.", "square", "50% 30%"),
      ph(9, "We won the cricket cup.", "landscape"),
      ph(10, "Awards day.", "landscape"),
      ph(11, "Collecting a trophy.", "portrait", "50% 25%"),
      ph(12, "The trophy table.", "landscape"),
    ],
  },
  {
    title: <>Off the <em>clock.</em></>, sub: "Hills, beaches, old forts and long drives.",
    photos: [
      ph(13, "Old fort walls, new sunglasses.", "portrait", "50% 20%"),
      ph(14, "Up in the hills.", "landscape"),
      ph(15, "Squinting at the sun, happily.", "landscape"),
      ph(16, "Beach nights.", "portrait", "50% 38%"),
      ph(17, "Somewhere green.", "portrait", "50% 25%"),
      ph(18, "Road trip with friends.", "landscape"),
    ],
  },
];
const OUTRO = { title: <>That&apos;s me. <em>Mostly.</em></>, sub: "Now you know the person behind the pixels." };

// ── 3D layout ──
const P = 900; // CSS perspective (px)
const GAP = 560, CH_GAP = 900, START = 700;
type Item = { kind: "photo" | "title"; x: number; y: number; z: number; w: number; h: number; ci: number; pi?: number };

function layout(vw: number) {
  const mobile = vw < 760;
  const items: Item[] = [];
  let z = -START, g = 0;
  const R = mobile ? vw * 0.34 : Math.min(vw * 0.32, 520);
  CHAPTERS.forEach((ch, ci) => {
    items.push({ kind: "title", x: 0, y: 0, z, w: 0, h: 0, ci });
    z -= CH_GAP * 0.7;
    ch.photos.forEach((p, pi) => {
      const th = ((g * 64 - 150) * Math.PI) / 180; // small steps around the tunnel → the string becomes a helix around you
      const base = mobile ? 200 : 380;
      const w = p.ratio === "landscape" ? base * 1.3 : p.ratio === "square" ? base : base * 0.86;
      const h = p.ratio === "landscape" ? w * 0.68 : p.ratio === "square" ? w : w * 1.28;
      // phones are tall: photos alternate above / below the centre, leaving a clear lane for the titles
      const x = mobile ? Math.cos(th) * vw * 0.3 : Math.cos(th) * R * 1.35;
      const y = mobile ? (g % 2 ? 1 : -1) * vw * 0.78 : Math.sin(th) * R * 0.72;
      items.push({ kind: "photo", x, y, z, w, h, ci, pi });
      z -= GAP; g++;
    });
    z -= CH_GAP * 0.3;
  });
  items.push({ kind: "title", x: 0, y: 0, z: z - 200, w: 0, h: 0, ci: CHAPTERS.length });
  return { items, depth: -z + 400, mobile };
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export default function PhotoTunnel() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const head = useRef<HTMLElement>(null);
  const hint = useRef<HTMLSpanElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);

  // static layout for SSR (desktop numbers); re-laid out on the client
  const initial = layout(1440);

  useEffect(() => {
    const st = stage.current!, wd = world.current!, cv = canvas.current!, ctx = cv.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let L = layout(st.clientWidth), W = 0, H = 0, raf = 0;
    const mouse = { x: 0, y: 0 }, cam = { x: 0, y: 0 };

    const place = () => {
      L.items.forEach((it, i) => {
        const el = els.current[i];
        if (!el) return;
        el.style.transform = `translate3d(${it.x}px, ${it.y}px, ${it.z}px) translate(-50%, -50%)`;
        if (it.kind === "photo") { el.style.width = `${it.w}px`; (el.firstElementChild as HTMLElement).style.height = `${it.h}px`; }
      });
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = st.clientWidth; H = st.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      L = layout(W); place();
    };
    const progress = () => {
      const r = section.current!.getBoundingClientRect();
      const range = r.height - (section.current!.firstElementChild as HTMLElement).clientHeight;
      return range > 0 ? clamp(-r.top / range, 0, 1) : 0;
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!section.current) return; // leaving the page: elements are gone, the loop stops on cleanup
      const pr = progress(), camZ = pr * L.depth;
      const intro = String(clamp(1 - pr / 0.035, 0, 1)); // the heading and hint step aside once you fly in
      if (head.current) head.current.style.opacity = intro;
      if (hint.current) hint.current.style.opacity = intro;
      // the mouse gently steers the camera
      cam.x += ((reduce ? 0 : mouse.x * 60) - cam.x) * 0.06;
      cam.y += ((reduce ? 0 : mouse.y * 40) - cam.y) * 0.06;
      wd.style.transform = `translate3d(${-cam.x}px, ${-cam.y}px, ${camZ}px)`;

      // depth fog: far things fade in from white, things passing the camera fade out
      const pins: { x: number; y: number; s: number }[] = [];
      L.items.forEach((it, i) => {
        const el = els.current[i];
        if (!el) return;
        const zr = it.z + camZ; // distance in front of the camera (0 = screen plane, P = at the eye)
        let op: number;
        if (it.kind === "title") op = clamp((P - 380 - zr) / 260, 0, 1) * (L.mobile ? clamp((zr + 1500) / 700, 0, 1) : clamp((zr + 2600) / 1400, 0, 1)); // dissolves before it gets huge
        else op = clamp((P - 120 - zr) / 260, 0, 1) * clamp((zr + 3400) / 1600, 0, 1);
        el.style.opacity = op.toFixed(3);
        el.style.visibility = op < 0.01 ? "hidden" : "visible";
        if (it.kind === "photo" && zr < P - 140 && op > 0.02) {
          const sc = P / (P - zr);
          pins.push({ x: W / 2 + (it.x - cam.x) * sc, y: H / 2 + (it.y - it.h / 2 - cam.y) * sc, s: sc });
        } else if (it.kind === "photo") pins.push({ x: NaN, y: NaN, s: 0 });
      });

      // the line: threads every visible photo, in order, like a string of lights
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "#0A0A0A"; ctx.lineCap = "round"; ctx.lineJoin = "round";
      for (let i = 0; i < pins.length - 1; i++) {
        const a = pins[i], b = pins[i + 1];
        if (!isFinite(a.x) || !isFinite(b.x)) continue;
        const sag = 40 * Math.min(a.s, b.s) + 10; // a little slack, like a real string
        ctx.lineWidth = clamp(1.4 * (a.s + b.s) * 0.5, 0.6, 3.2);
        ctx.globalAlpha = clamp(Math.min(a.s, b.s) * 1.6, 0.15, 1);
        ctx.beginPath(); ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo((a.x + b.x) / 2, Math.max(a.y, b.y) + sag, b.x, b.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const onMove = (e: PointerEvent) => { const r = st.getBoundingClientRect(); mouse.x = (e.clientX - r.left) / r.width - 0.5; mouse.y = (e.clientY - r.top) / r.height - 0.5; };
    const onLeave = () => { mouse.x = mouse.y = 0; };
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

  let photoNo = 0;
  return (
    <section ref={section} className={s.section} id="me" aria-labelledby="tunnel-title">
      <div ref={stage} className={s.stage}>
        <canvas ref={canvas} className={s.canvas} aria-hidden="true" />
        <div className={s.viewport} style={{ perspective: `${P}px` }}>
          <div ref={world} className={s.world}>
            {initial.items.map((it, i) => {
              if (it.kind === "title") {
                const ch = it.ci < CHAPTERS.length ? CHAPTERS[it.ci] : OUTRO;
                return (
                  <div key={`t${i}`} ref={(el) => { els.current[i] = el; }} className={s.titlePlane} style={{ transform: `translate3d(0px, 0px, ${it.z}px) translate(-50%, -50%)` }}>
                    <h3 className={s.chTitle}>{ch.title}</h3>
                    <p className={s.chSub}>{ch.sub}</p>
                  </div>
                );
              }
              const p = CHAPTERS[it.ci].photos[it.pi!];
              photoNo++;
              const n = String(photoNo).padStart(2, "0");
              return (
                <div key={`p${i}`} ref={(el) => { els.current[i] = el; }} className={s.photo} style={{ width: it.w, transform: `translate3d(${it.x}px, ${it.y}px, ${it.z}px) translate(-50%, -50%)` }}>
                  <div className={s.frame} style={{ height: it.h }}>
                    <span className={s.pin} aria-hidden="true" />
                    {p.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.src} alt={p.caption} decoding="async" style={{ objectPosition: p.pos ?? "50% 50%" }} />
                    ) : (
                      <div className={s.placeholder} aria-label={`Photo ${n} placeholder`}>
                        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M4 7h3l2-2h6l2 2h3v12H4z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                        <span>PHOTO {n}</span>
                        <small>{p.ratio}</small>
                      </div>
                    )}
                  </div>
                  <p className={s.caption}>{p.caption}</p>
                </div>
              );
            })}
          </div>
        </div>
        <header ref={head} className={s.head}>
          <h2 id="tunnel-title" className={s.title}>Behind the <em>pixels.</em></h2>
        </header>
        <span ref={hint} className={s.hint}>Scroll to fly in ↓</span>
      </div>
    </section>
  );
}
