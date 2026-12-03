"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { links, person, work } from "@/content/site";
import { bootDelay, clamp, easeMove, reducedMotion } from "@/lib/motion";

type Kind = "core" | "hub" | "case" | "craft" | "link" | "noise";
type Node = {
  id: string;
  label: string;
  kind: Kind;
  parent?: string;
  ang?: number;
  href?: string;
  short?: string;
  info?: [string, string, string];
  // runtime
  x: number; y: number; rx: number; ry: number; sx: number; sy: number; ph: number;
  k: number; kFrom: number; kTo: number; t0: number; dur: number; rank: number;
};

const NOISE = ["v2_final_FINAL", "legacy flow", "stakeholder note", "\"make it pop\"", "edge case #47", "JIRA-1042", "Frame 488267", "raw data dump", "assumption", "meeting notes"];

function buildNodes(): Node[] {
  const base = (n: Partial<Node> & { id: string; label: string; kind: Kind }) =>
    ({ x: 0, y: 0, rx: 0, ry: 0, sx: 0, sy: 0, ph: 0, k: 0, kFrom: 0, kTo: 0, t0: 0, dur: 450, rank: 0, ...n }) as Node;
  const list: Node[] = [
    base({ id: "core", label: "vivek", kind: "core", info: ["Core switch", "Online", `${person.role} · ${person.city}`] }),
    base({ id: "work", label: "WORK", kind: "hub", parent: "core", ang: -140 }),
    base({ id: "craft", label: "CRAFT", kind: "hub", parent: "core", ang: -45 }),
    base({ id: "connect", label: "CONNECT", kind: "hub", parent: "core", ang: 40 }),
    ...work.map((w) => base({ id: w.slug, label: w.title.replace("Visualizing ", ""), kind: "case", parent: "work", short: w.short, href: `/work/${w.slug}`, info: [`Case study ${w.n}`, "Provisioning", w.domain] })),
    base({ id: "ds", label: "Design systems", kind: "craft", parent: "craft", info: ["Skill", "Verified", "Taxonomies, states, tokens"] }),
    base({ id: "zero", label: "0 → 1 products", kind: "craft", parent: "craft", info: ["Skill", "Verified", "Blank page to shipped"] }),
    base({ id: "res", label: "User research", kind: "craft", parent: "craft", info: ["Skill", "Verified", "Audits, walkthroughs, benchmarks"] }),
    base({ id: "plug", label: "Figma plugins", kind: "craft", parent: "craft", href: "#lab", info: ["Skill", "Verified", "Try it in the Lab §5"] }),
    base({ id: "li", label: "LinkedIn", kind: "link", parent: "connect", href: links.linkedin, info: ["Port :443", "Open", "Opens in a new tab"] }),
    base({ id: "be", label: "Behance", kind: "link", parent: "connect", href: links.behance, info: ["Port :8080", "Open", "Opens in a new tab"] }),
    base({ id: "mail", label: "Email", kind: "link", parent: "connect", href: `mailto:${person.email}`, info: ["Port :25", "Open", "Say hello"] }),
    base({ id: "cv", label: "Resume", kind: "link", parent: "connect", href: links.resume, info: ["Port :21", "Open", "Opens in a new tab"] }),
    ...NOISE.map((l, i) => base({ id: `n${i}`, label: l, kind: "noise" })),
  ];
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  list.forEach((n) => (n.ph = rnd() * Math.PI * 2));
  // arrival order: core → hubs → leaves (clockwise by hub)
  const order = [...list.filter((n) => n.kind === "core"), ...list.filter((n) => n.kind === "hub"), ...list.filter((n) => ["case", "craft", "link"].includes(n.kind))];
  order.forEach((n, i) => (n.rank = i));
  return list;
}

type Colors = { ink: string; mute: string; line: string; bg: string; online: string; plan: string; note: string; mono: string; sans: string };
function readColors(): Colors {
  const cs = getComputedStyle(document.documentElement);
  const v = (n: string) => cs.getPropertyValue(n).trim();
  return { ink: v("--ink"), mute: v("--mute"), line: v("--line-strong"), bg: v("--bg"), online: v("--online"), plan: v("--plan"), note: v("--note"), mono: v("--font-mono") || "monospace", sans: v("--font-sans") || "sans-serif" };
}

export type MapMode = "tangled" | "simple";

export default function NetworkMap({ mode, geometry }: { mode: MapMode; geometry?: (g: { cx: number; cy: number }) => void }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const insp = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [nodes] = useState(buildNodes);
  const modeRef = useRef<{ mode: MapMode; at: number }>({ mode: "tangled", at: 0 });
  const geoRef = useRef(geometry);
  useEffect(() => {
    geoRef.current = geometry;
  }, [geometry]);
  const [hover, setHover] = useState<Node | null>(null);
  const hoverRef = useRef<Node | null>(null);
  useEffect(() => {
    hoverRef.current = hover;
  }, [hover]);

  // mode changes → schedule the sequence
  useEffect(() => {
    const reduce = reducedMotion();
    const now = performance.now();
    const first = modeRef.current.at === 0;
    const start = now + (first ? bootDelay() + 250 : 0);
    modeRef.current = { mode, at: start };
    const solid = nodes.filter((n) => n.kind !== "noise");
    solid.forEach((n) => {
      n.kFrom = n.k;
      n.kTo = mode === "simple" ? 1 : 0;
      n.dur = reduce ? 0 : 450;
      n.t0 = reduce ? now : mode === "simple" ? start + 600 + n.rank * 45 : start + (solid.length - n.rank) * 20;
      if (reduce) n.k = n.kTo;
    });
  }, [mode, nodes]);

  useEffect(() => {
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const reduce = reducedMotion();
    let W = 0, H = 0, cx = 0, cy = 0, R1 = 0, R2 = 0, desktop = true, compact = false;
    const MOBILE_ANG: Record<string, number> = { work: -90, craft: 10, connect: 170 };
    let C = readColors();
    let raf = 0;
    let running = true;

    let s2 = 99;
    const rnd = () => (s2 = (s2 * 16807) % 2147483647) / 2147483647;
    const cross: [Node, Node][] = [];
    const solid = nodes.filter((n) => n.kind !== "noise");
    for (let i = 0; i < 16; i++) {
      const a = nodes[(rnd() * nodes.length) | 0], b = solid[(rnd() * solid.length) | 0];
      if (a !== b) cross.push([a, b]);
    }

    function layout() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      desktop = W >= 1024;
      compact = W < 760;
      const s = desktop ? Math.min(W * 0.46, H * 0.68) : compact ? Math.min(W * 0.84, H * 0.44) : Math.min(W * 0.9, H * 0.54);
      cx = desktop ? W * 0.66 : W * 0.5;
      cy = desktop ? H * 0.4 : compact ? H * 0.27 : H * 0.3;
      R1 = s * 0.2; R2 = s * 0.47;
      geoRef.current?.({ cx, cy });
      const core = byId.core;
      core.sx = cx; core.sy = cy;
      for (const hid of ["work", "craft", "connect"]) {
        const hub = byId[hid], a = (((compact ? MOBILE_ANG[hid] : hub.ang) ?? 0) * Math.PI) / 180;
        hub.sx = cx + Math.cos(a) * R1; hub.sy = cy + Math.sin(a) * R1;
        const kids = nodes.filter((n) => n.parent === hid), spread = ((desktop ? 22 : compact ? 34 : 30) * Math.PI) / 180;
        kids.forEach((k, i) => {
          const ka = a + (i - (kids.length - 1) / 2) * spread;
          k.sx = cx + Math.cos(ka) * R2; k.sy = cy + Math.sin(ka) * R2;
        });
      }
      let s3 = 7;
      const r3 = () => (s3 = (s3 * 16807) % 2147483647) / 2147483647;
      const x0 = desktop ? W * 0.3 : W * 0.04, x1 = W * 0.96, y0 = H * 0.06, y1 = desktop ? H * 0.9 : H * 0.6;
      nodes.forEach((n) => {
        n.rx = x0 + r3() * (x1 - x0); n.ry = y0 + r3() * (y1 - y0);
        if (!n.x) { n.x = n.rx; n.y = n.ry; }
      });
    }

    function tickNodes(t: number) {
      const simple = modeRef.current.mode === "simple";
      const at = modeRef.current.at;
      // chaos (noise + cross links) visibility
      let chaos: number;
      if (reduce) chaos = simple ? 0 : 1;
      else if (simple) chaos = 1 - clamp((t - (at + 150)) / 450, 0, 1);
      else chaos = clamp((t - at) / 300, 0, 1);
      nodes.forEach((n) => {
        if (n.kind === "noise") {
          const d = reduce ? 0 : 10;
          n.x = n.rx + Math.cos(t / 1400 + n.ph) * d;
          n.y = n.ry + Math.sin(t / 1100 + n.ph) * d;
          return;
        }
        n.k = n.dur === 0 ? n.kTo : n.kFrom + (n.kTo - n.kFrom) * easeMove(clamp((t - n.t0) / n.dur, 0, 1));
        const drift = reduce ? 0 : (1 - n.k) * 10;
        const tx = n.rx + Math.cos(t / 1400 + n.ph) * drift, ty = n.ry + Math.sin(t / 1100 + n.ph) * drift;
        const breathe = reduce || n.k < 1 ? 0 : Math.sin(t / 900 + n.ph) * 1.5; // the one organic exception
        n.x = tx + (n.sx - tx) * n.k;
        n.y = ty + (n.sy - ty) * n.k + breathe;
      });
      return chaos;
    }

    function plotFrac(child: Node, t: number) {
      if (modeRef.current.mode !== "simple") return child.k;
      if (child.dur === 0) return 1;
      return clamp((t - (child.t0 + child.dur)) / 120, 0, 1);
    }

    function draw(t: number) {
      const chaos = tickNodes(t);
      const simple = modeRef.current.mode === "simple";
      const at = modeRef.current.at;
      const dm = document.documentElement.classList.contains("dm");
      const hov = hoverRef.current;
      ctx.clearRect(0, 0, W, H);

      if (dm) {
        ctx.save();
        ctx.setLineDash([4, 6]); ctx.strokeStyle = C.note; ctx.lineWidth = 1;
        [R1, R2].forEach((r) => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); });
        ctx.setLineDash([]); ctx.fillStyle = C.note; ctx.font = `500 11px ${C.mono}`;
        ctx.fillText("R1 = 0.20s · hubs", cx + R1 * 0.72 + 6, cy + R1 * 0.72 + 14);
        ctx.fillText("R2 = 0.47s · leaves 22° apart", cx + R2 * 0.72 + 6, cy + R2 * 0.72 + 14);
        ctx.restore();
      }

      // cross (chaos) links
      if (chaos > 0.01) {
        ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.globalAlpha = chaos * 0.7;
        cross.forEach(([a, b]) => { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); });
        ctx.globalAlpha = 1;
      }

      // tree links: faint while travelling, then plotted solid
      nodes.forEach((n) => {
        if (!n.parent) return;
        const p = byId[n.parent];
        ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.globalAlpha = 1 - n.k;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(n.x, n.y); ctx.stroke();
        const f = plotFrac(n, t);
        if (f > 0) {
          const hot = hov && (hov === n || hov === p);
          ctx.globalAlpha = 1; ctx.strokeStyle = C.ink; ctx.lineWidth = hot ? 1.6 : 1.1;
          ctx.globalAlpha = hot ? 1 : 0.55;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + (n.x - p.x) * f, p.y + (n.y - p.y) * f); ctx.stroke();
          if (f >= 1 && simple && !reduce) { // packets — part of the living network
            const u = ((t / 2600) + n.ph / 6.28) % 1;
            ctx.globalAlpha = Math.sin(u * Math.PI);
            ctx.fillStyle = n.kind === "craft" ? C.plan : C.online;
            ctx.fillRect(p.x + (n.x - p.x) * u - 2, p.y + (n.y - p.y) * u - 2, 4, 4);
          }
        }
        ctx.globalAlpha = 1;
      });

      // scan line sweeps once at the start of a simplify
      if (simple && !reduce) {
        const sp = clamp((t - at) / 600, 0, 1);
        if (sp > 0 && sp < 1) {
          ctx.strokeStyle = C.online; ctx.globalAlpha = 0.8; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(sp * W, 0); ctx.lineTo(sp * W, H); ctx.stroke(); ctx.globalAlpha = 1;
        }
      }

      // nodes
      nodes.forEach((n) => {
        const isHov = hov === n;
        if (n.kind === "noise") {
          if (chaos < 0.02) return;
          ctx.globalAlpha = chaos;
          ctx.fillStyle = C.mute; ctx.beginPath(); ctx.arc(n.x, n.y, 2.5, 0, Math.PI * 2); ctx.fill();
          ctx.font = `400 11px ${C.mono}`; ctx.textAlign = "left"; ctx.textBaseline = "middle";
          ctx.fillText(n.label, n.x + 7, n.y);
          ctx.globalAlpha = 1;
          return;
        }
        if (n.kind === "core") {
          const r = isHov ? 19 : 17;
          ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = C.bg; ctx.font = `500 11px ${C.mono}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(n.label, n.x, n.y + 0.5);
          return;
        }
        if (n.kind === "hub") {
          ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(n.x, n.y, 4, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = C.mute; ctx.font = `500 11px ${C.mono}`; ctx.textAlign = "center"; ctx.textBaseline = "bottom";
          ctx.fillText(n.label, n.x, n.y - 9);
          return;
        }
        const col = n.kind === "case" ? C.online : n.kind === "craft" ? C.plan : C.ink;
        const r = (n.kind === "case" ? 8 : 6.5) * (isHov ? 1.3 : 1);
        ctx.fillStyle = C.bg; ctx.strokeStyle = col; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (n.k >= 1) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(n.x, n.y, r * 0.42, 0, Math.PI * 2); ctx.fill(); }
        if (compact) {
          // phones: only the three case studies get (short) labels, centred above the node
          if (n.kind === "case") {
            ctx.font = `500 13px ${C.sans}`; ctx.fillStyle = C.ink; ctx.textAlign = "center"; ctx.textBaseline = "bottom";
            ctx.fillText(n.short ?? n.label, n.x, n.y - r - 6);
          }
          return;
        }
        const right = n.k > 0.5 ? n.sx >= cx - 1 : true;
        ctx.font = n.kind === "case" ? `500 15px ${C.sans}` : `400 14px ${C.sans}`;
        ctx.fillStyle = n.kind === "case" ? C.ink : C.mute;
        ctx.textAlign = right ? "left" : "right"; ctx.textBaseline = "middle";
        let lx = n.x + (right ? r + 8 : -r - 8);
        const tw = ctx.measureText(n.label).width;
        if (right && lx + tw > W - 8) { ctx.textAlign = "right"; lx = n.x - r - 8; }
        if (!right && lx - tw < 8) { ctx.textAlign = "left"; lx = n.x + r + 8; }
        ctx.fillText(n.label, lx, n.y);
      });
    }

    function frame(t: number) {
      if (running) draw(t);
      raf = requestAnimationFrame(frame);
    }

    layout();
    raf = requestAnimationFrame(frame);
    const ro = new ResizeObserver(layout);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => (running = e.isIntersecting));
    io.observe(cv);
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => (C = readColors());
    mq.addEventListener("change", onScheme);

    // pointer: hover inspector + click to open
    const hit = (x: number, y: number) => {
      let best: Node | null = null, bd = 1e9;
      nodes.forEach((n) => {
        if (n.kind === "noise" || n.kind === "hub") return;
        const d = Math.hypot(n.x - x, n.y - y);
        if (d < 22 && d < bd) { bd = d; best = n; }
      });
      return best as Node | null;
    };
    const pos = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const onMove = (e: PointerEvent) => {
      const p = pos(e), n = hit(p.x, p.y);
      setHover(n);
      cv.style.cursor = n?.href ? "pointer" : "default";
      const el = insp.current;
      if (el && n) { el.style.left = Math.min(p.x + 18, W - 290) + "px"; el.style.top = Math.min(p.y + 18, H - 130) + "px"; }
    };
    const onLeave = () => setHover(null);
    const onClick = (e: PointerEvent) => {
      const p = pos(e), n = hit(p.x, p.y);
      if (!n?.href) return;
      if (n.href.startsWith("/")) router.push(n.href);
      else if (n.href.startsWith("#")) document.querySelector(n.href)?.scrollIntoView();
      else if (n.href.startsWith("mailto")) window.location.href = n.href;
      else window.open(n.href, "_blank", "noopener");
    };
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerleave", onLeave);
    cv.addEventListener("click", onClick as EventListener);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      mq.removeEventListener("change", onScheme);
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerleave", onLeave);
      cv.removeEventListener("click", onClick as EventListener);
    };
  }, [router, nodes]);

  const accessible = nodes.filter((n) => n.href);
  return (
    <>
      <canvas ref={canvas} role="img" aria-label="Network map: Vivek at the centre, connected to three case studies, four skills and four contact links. Switch between tangled and simplified with the toggle." />
      <div ref={insp} className={`inspector${hover?.info ? " on" : ""}`} aria-hidden="true">
        {hover?.info && (
          <>
            <span className="pix">{hover.info[0]}</span>
            <b>{hover.label}</b>
            <dl>
              <dt>status</dt><dd>{hover.info[1]}</dd>
              <dt>detail</dt><dd>{hover.info[2]}</dd>
              {hover.href && (<><dt>action</dt><dd>click to open</dd></>)}
            </dl>
          </>
        )}
      </div>
      <ul className="sr-only" aria-label="Network map links">
        {accessible.map((n) => (
          <li key={n.id}><a href={n.href}>{n.label}{n.info ? ` — ${n.info[2]}` : ""}</a></li>
        ))}
      </ul>
    </>
  );
}
