"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import s from "./CanvasWork.module.css";

// ───────────────────────────────────────────────────────────────
//  §2 "The Canvas" — Vivek's work as a live design file.
//  Scroll flies a camera across the board; collaborators comment.
// ───────────────────────────────────────────────────────────────

type Who = "Vivek" | "PM" | "Dev" | "Client" | "Founder";
const PEOPLE: Record<Who, string> = { Vivek: "#0A0A0A", PM: "#FF6B1A", Dev: "#12A150", Client: "#7B61FF", Founder: "#E0338A" };

type Comment = { who: Who; text: string; at: [number, number] }; // at = position relative to the frame (0..1)
type Frame = {
  slug: string; layer: string; title: string; domain: string; year: string; role: string; line: string;
  img: string; x: number; y: number; w: number; h: number; pos?: string;
  thread: Comment[]; me: [number, number];
};

// Comments are short story beats taken from the real case studies.
const FRAMES: Frame[] = [
  {
    slug: "enterprise-networks", layer: "Network Platform / Topology", title: "Visualizing Enterprise Networks",
    domain: "Enterprise SaaS", year: "2024 — now", role: "Senior UX Designer",
    line: "Planning, deployment and live monitoring of enterprise networks, on one map.",
    img: "/work/topology.jpg", x: 0, y: 0, w: 1280, h: 800,
    thread: [
      { who: "PM", text: "Admins jump between four tools to see one network.", at: [0.18, 0.2] },
      { who: "Vivek", text: "One map. Snapshots show exactly what changed.", at: [0.24, 0.36] },
    ],
    me: [0.82, 0.86],
  },
  {
    slug: "ios-glass-migration", layer: "iOS / Liquid Glass", title: "iOS Glass Migration",
    domain: "iOS · Design tooling", year: "2026", role: "Product Designer",
    line: "A Figma plugin I built to migrate dozens of screens to Liquid Glass, one click per screen.",
    img: "/work/glass.jpg", x: 1500, y: -140, w: 1120, h: 731,
    thread: [
      { who: "Dev", text: "It flagged 86 “buttons” on one screen?", at: [0.62, 0.3] },
      { who: "Vivek", text: "Fixed. Anything under 40px is an icon now.", at: [0.68, 0.46] },
    ],
    me: [0.2, 0.84],
  },
  {
    slug: "digital-wellness", layer: "REVIV / Booking flow", title: "Digital Wellness Experience",
    domain: "Healthcare", year: "2023 — 24", role: "Solo Product Designer",
    line: "A WhatsApp-first booking flow for a premium wellness brand launching in India.",
    img: "/work/reviv.jpg", x: 260, y: 1060, w: 900, h: 1100, pos: "top",
    thread: [
      { who: "Client", text: "Can we add a longer booking form?", at: [0.6, 0.16] },
      { who: "Vivek", text: "Let's book on WhatsApp instead. That's where they already are.", at: [0.64, 0.28] },
    ],
    me: [0.86, 0.6],
  },
];
const TITLE = { x: 0, y: -520, w: 1600, h: 380 };

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const hold = (f: number) => smooth(clamp((f - 0.2) / 0.6, 0, 1));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Cam = { x: number; y: number; s: number };

export default function CanvasWork() {
  const router = useRouter();
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const me = useRef<HTMLDivElement>(null);
  const zoom = useRef<HTMLSpanElement>(null);
  const coords = useRef<HTMLSpanElement>(null);
  const pins = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(-1); // -1 = overview
  const [opening, setOpening] = useState<{ r: DOMRect; img: string; slug: string; pos?: string } | null>(null);
  const goTo = useRef<(k: number) => void>(() => {});

  useEffect(() => {
    const vp = viewport.current!, wd = world.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = -2;
    const cur = { x: -200, y: -200 };

    const region = () => {
      const W = vp.clientWidth, H = vp.clientHeight;
      return { W, H, cx: W / 2, cy: H / 2 };
    };
    const fit = (x: number, y: number, w: number, h: number, pad: number): Cam => {
      const { W, H } = region();
      return { x: x + w / 2, y: y + h / 2, s: Math.min((W * pad) / w, (H * pad) / h) };
    };
    const overview = (): Cam => {
      const xs = [TITLE.x, ...FRAMES.map((f) => f.x)], ys = [TITLE.y, ...FRAMES.map((f) => f.y)];
      const xe = [TITLE.x + TITLE.w, ...FRAMES.map((f) => f.x + f.w)], ye = [TITLE.y + TITLE.h, ...FRAMES.map((f) => f.y + f.h)];
      const x0 = Math.min(...xs), y0 = Math.min(...ys), x1 = Math.max(...xe), y1 = Math.max(...ye);
      return fit(x0, y0, x1 - x0, y1 - y0, 0.86);
    };
    const stops = (): Cam[] => {
      const o = overview();
      return [o, ...FRAMES.map((f) => fit(f.x, f.y, f.w, f.h, 0.74)), { ...o, s: o.s * 0.92 }];
    };

    const progress = () => {
      const r = section.current!.getBoundingClientRect();
      return clamp(-r.top / (r.height - window.innerHeight), 0, 1);
    };

    goTo.current = (k: number) => {
      const el = section.current!, total = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: el.offsetTop + (total * (k + 1)) / (FRAMES.length + 1), behavior: reduce ? "auto" : "smooth" });
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const st = stops(), n = st.length - 1;
      const c = progress() * n;
      const i0 = Math.min(Math.floor(c), n - 1), e = reduce ? Math.round(c - i0) : hold(c - i0);
      const A = st[i0], B = st[i0 + 1];
      // camera swoop: zoom out mid-flight, like flying across a canvas
      const swoop = reduce ? 1 : 1 - 0.34 * Math.sin(Math.PI * e);
      const cam: Cam = { x: lerp(A.x, B.x, e), y: lerp(A.y, B.y, e), s: lerp(A.s, B.s, e) * swoop };
      const { cx, cy } = region();
      const tx = cx - cam.x * cam.s, ty = cy - cam.y * cam.s;
      wd.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${cam.s})`;
      wd.style.setProperty("--inv", String(1 / cam.s));
      vp.style.backgroundSize = `${24 * cam.s * 2.2}px ${24 * cam.s * 2.2}px`;
      vp.style.backgroundPosition = `${tx}px ${ty}px`;
      const toScreen = (wx: number, wy: number) => ({ x: wx * cam.s + tx, y: wy * cam.s + ty });

      // which frame is selected (only when the camera has settled on it)
      const nearest = Math.round(c), settled = Math.abs(c - nearest) < 0.3;
      const act = settled && nearest >= 1 && nearest <= FRAMES.length ? nearest - 1 : -1;
      if (act !== last) { last = act; setActive(act); }

      // Vivek's cursor trails the camera and parks on the selected frame
      let target: { x: number; y: number };
      if (act >= 0) { const f = FRAMES[act]; target = toScreen(f.x + f.w * f.me[0], f.y + f.h * f.me[1]); }
      else { target = toScreen(TITLE.x + TITLE.w * 0.92, TITLE.y + TITLE.h * 0.95); }
      const t = performance.now() / 1000;
      cur.x += (target.x + Math.sin(t * 1.3) * 4 - cur.x) * 0.12;
      cur.y += (target.y + Math.cos(t * 1.1) * 3 - cur.y) * 0.12;
      if (me.current) me.current.style.transform = `translate(${cur.x}px, ${cur.y}px)`;

      // comment pins follow their world anchors
      FRAMES.forEach((f, fi) => f.thread.forEach((cm, ci) => {
        const el = pins.current[fi * 2 + ci];
        if (!el) return;
        const p = toScreen(f.x + f.w * cm.at[0], f.y + f.h * cm.at[1]);
        el.style.transform = `translate(${p.x}px, ${p.y}px)`;
      }));

      if (zoom.current) zoom.current.textContent = `${Math.round(cam.s * 100)}%`;
      if (coords.current) coords.current.textContent = `X ${Math.round(cam.x)}  Y ${Math.round(cam.y)}`;
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  // click a frame → it expands to fill the screen, then opens the case study
  const open = (f: Frame, el: HTMLElement) => {
    setOpening({ r: el.getBoundingClientRect(), img: f.img, slug: f.slug, pos: f.pos });
  };
  const sheet = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!opening || !sheet.current) return;
    const { r } = opening;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const anim = sheet.current.animate(
      [
        { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, borderRadius: "2px" },
        { left: "0px", top: "0px", width: "100vw", height: "100vh", borderRadius: "0px" },
      ],
      { duration: reduce ? 1 : 700, easing: "cubic-bezier(0.7, 0, 0.2, 1)", fill: "forwards" }
    );
    anim.onfinish = () => router.push(`/work/${opening.slug}`);
  }, [opening, router]);

  const f = active >= 0 ? FRAMES[active] : null;

  return (
    <section ref={section} className={s.section} id="work" aria-labelledby="work-title">
      <div className={s.stage}>
        {/* top bar */}
        <header className={s.top}>
          <div className={s.file}>
            <span className={s.mark} aria-hidden="true">V</span>
            <span className={s.path}>Vivek Shitwal <i>/</i> <b id="work-title">Selected work</b></span>
          </div>
          <div className={s.people} aria-label="Collaborators in this file">
            {(Object.keys(PEOPLE) as Who[]).map((p) => (
              <span key={p} title={p} style={{ background: PEOPLE[p] }}>{p[0]}</span>
            ))}
          </div>
          <a className={s.hi} href="mailto:viveksheetwal2000@gmail.com">Say hi</a>
        </header>

        {/* layers panel */}
        <aside className={s.layers} aria-label="Projects">
          <p className={s.panelTitle}>Layers</p>
          <button type="button" className={`${s.layer} ${active === -1 ? s.layerOn : ""}`} onClick={() => goTo.current(-1)}>
            <span className={s.ico}>T</span> Selected work
          </button>
          {FRAMES.map((fr, k) => (
            <button key={fr.slug} type="button" className={`${s.layer} ${active === k ? s.layerOn : ""}`} onClick={() => goTo.current(k)}>
              <span className={s.ico}>#</span> {fr.layer}
            </button>
          ))}
          <p className={s.panelFoot}>Scroll to fly through the board.</p>
        </aside>

        {/* the canvas */}
        <div ref={viewport} className={s.viewport}>
          <div ref={world} className={s.world}>
            <div className={s.title} style={{ left: TITLE.x, top: TITLE.y, width: TITLE.w, height: TITLE.h }}>
              <span className={s.frameName}>Text · Selected work</span>
              <h2>Selected <em>work.</em></h2>
              <p>2022 — 2026 · four frames · scroll to fly in</p>
            </div>
            {FRAMES.map((fr, k) => (
              <button
                key={fr.slug}
                type="button"
                className={`${s.frame} ${active === k ? s.sel : ""}`}
                style={{ left: fr.x, top: fr.y, width: fr.w, height: fr.h }}
                onClick={(ev) => open(fr, ev.currentTarget)}
                aria-label={`Open ${fr.title}`}
              >
                <span className={s.frameName}>{fr.layer}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fr.img} alt="" style={{ objectPosition: fr.pos === "top" ? "top center" : "center" }} />
                <span className={s.handles} aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></span>
                <span className={s.dims} aria-hidden="true">{fr.w} × {fr.h}</span>
              </button>
            ))}
          </div>

          {/* comment threads (screen space, anchored to the world) */}
          {FRAMES.map((fr, fi) => fr.thread.map((cm, ci) => (
            <div key={`${fi}-${ci}`} ref={(el) => { pins.current[fi * 2 + ci] = el; }} className={`${s.pin} ${active === fi ? s.pinOn : ""}`} style={{ ["--c" as string]: PEOPLE[cm.who], ["--d" as string]: `${ci * 900 + 350}ms` }} aria-hidden={active !== fi}>
              <span className={s.avatar}>{cm.who[0]}</span>
              <span className={s.bubble}><b>{cm.who}</b>{cm.text}</span>
            </div>
          )))}

          {/* Vivek's cursor */}
          <div ref={me} className={s.me} aria-hidden="true">
            <svg width="22" height="24" viewBox="0 0 22 24"><path d="M2 2 L2 20 L7 15.5 L10.5 22.5 L14 21 L10.5 14 L17 14 Z" fill="#0A0A0A" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
            <span>Vivek</span>
          </div>
        </div>

        {/* properties panel */}
        <aside className={s.props} aria-live="polite">
          <p className={s.panelTitle}>{f ? "Frame" : "Board"}</p>
          {f ? (
            <div key={f.slug} className={s.propsBody}>
              <div className={s.grid2}><span>W</span><b>{f.w}</b><span>H</span><b>{f.h}</b></div>
              <h3>{f.title}</h3>
              <p className={s.line}>{f.line}</p>
              <dl>
                <div><dt>Domain</dt><dd>{f.domain}</dd></div>
                <div><dt>Role</dt><dd>{f.role}</dd></div>
                <div><dt>Year</dt><dd>{f.year}</dd></div>
              </dl>
              <button type="button" className={s.openBtn} onClick={() => {
                const el = document.querySelectorAll(`.${s.frame}`)[active] as HTMLElement | undefined;
                if (el) open(f, el);
              }}>Open case study ↗</button>
            </div>
          ) : (
            <div className={s.propsBody}>
              <h3>Four products.<br />Five years.</h3>
              <p className={s.line}>Enterprise networks, iOS tooling, healthcare and HR tech. Scroll and I&apos;ll walk you through each frame.</p>
            </div>
          )}
        </aside>

        {/* toolbar */}
        <div className={s.toolbar} aria-hidden="true">
          <span className={s.toolOn}>➤</span><span>#</span><span>✎</span><span>T</span><span>◌</span>
          <i />
          <span ref={coords} className={s.mono} />
          <span ref={zoom} className={s.mono} />
        </div>

        {/* mobile project card */}
        <div className={s.card} aria-hidden="true">
          {f ? (<><b>{f.title}</b><span>{f.domain} · {f.year}</span></>) : (<><b>Selected work</b><span>Scroll to fly through</span></>)}
        </div>
      </div>

      {opening && (
        <div ref={sheet} className={s.sheet} style={{ left: opening.r.left, top: opening.r.top, width: opening.r.width, height: opening.r.height }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={opening.img} alt="" style={{ objectPosition: opening.pos === "top" ? "top center" : "center" }} />
        </div>
      )}
    </section>
  );
}
