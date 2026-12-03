"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import g from "./Glass.module.css";

// The plugin's REAL classifier (copied from its code.js), run live on a rebuilt device card.
// A scan line sweeps the card and each layer is outlined as the line reaches it.
// While on screen it switches between the tool's view and a designer's view, until the visitor takes over.

type Kind = "navbar" | "card" | "button" | null;
function classify(w: number, h: number): Kind {
  const MIN = 40;
  if (w < MIN || h < MIN) return null;
  if (w > 300 && h < 70) return "navbar";
  if (w < 220 && h < 70) return "button";
  if (w > 150 && h >= 70 && h < 500) return "card";
  return null;
}

const NAME: Record<Exclude<Kind, null>, string> = { navbar: "Nav bar", card: "Card", button: "Button" };
const REAL = ["Card", "Status row", "Title row", "Status badge", "Photo"];
type Box = { id: string; x: number; y: number; w: number; h: number; kind: Kind; real: string };
const SCAN = 1800;

export default function SizeRule() {
  const [view, setView] = useState<"tool" | "real">("tool");
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const [fit, setFit] = useState({ w: 0, s: 1 });
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  // Full width on wide screens. On phones the card keeps its real iPhone width (358 px, as in Figma)
  // and is scaled down to fit, so the tool's rule sees the same sizes it saw in the file.
  const MIN_W = 358;
  const measure = useCallback(() => {
    const c = card.current, st = stage.current;
    if (!c || !st) return;
    const avail = st.clientWidth;
    const w = Math.max(avail, MIN_W), s = avail / w;
    setFit((f) => (f.w === w && f.s === s ? f : { w, s }));
    const cr = c.getBoundingClientRect();
    const all = [c, ...Array.from(c.querySelectorAll<HTMLElement>("[data-l]"))];
    setBoxes(all.map((el, i) => {
      const r = el.getBoundingClientRect();
      const bw = Math.round(r.width / s), bh = Math.round(r.height / s);
      return { id: `${i}`, x: (r.left - cr.left) / s, y: (r.top - cr.top) / s, w: bw, h: bh, kind: classify(bw, bh), real: el.dataset.l || "Card" };
    }));
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (stage.current) ro.observe(stage.current);
    if (card.current) ro.observe(card.current);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [measure]);

  // start when seen; switch views on its own until the visitor clicks
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true); }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || !auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setView((v) => (v === "tool" ? "real" : "tool")), 5200);
    return () => clearInterval(id);
  }, [seen, auto]);
  const pick = (v: "tool" | "real") => { setAuto(false); setView(v); };

  const counts = { navbar: 0, card: 0, button: 0, skipped: 0 };
  boxes.forEach((b) => { if (b.kind) counts[b.kind]++; else counts.skipped++; });
  const shown = boxes.filter((b) => (view === "tool" ? b.kind : REAL.includes(b.real)));
  const H = boxes[0]?.h || 300;

  return (
    <figure ref={root} className={g.rule}>
      <div className={g.ruleBar}>
        <div className={g.seg} role="group" aria-label="What to show">
          <button type="button" aria-pressed={view === "tool"} onClick={() => pick("tool")}>What the tool sees</button>
          <button type="button" aria-pressed={view === "real"} onClick={() => pick("real")}>What it really is</button>
        </div>
      </div>

      <div ref={stage} className={g.ruleStage} style={fit.s < 1 ? { height: (boxes[0]?.h || 300) * fit.s } : undefined}>
       <div className={g.ruleFit} style={fit.s < 1 ? { width: fit.w, transform: `scale(${fit.s})` } : undefined}>
        <div ref={card} className={g.dc}>
          <div data-l="Status row" className={g.dcHead}><span data-l="Icon" className={g.dcCloud} />Initialized</div>
          <div data-l="Title row" className={g.dcTitle}>
            <span><b>EAP-101</b> · <i>Ceiling</i></span>
            <span data-l="Status badge" className={g.dcPill}>Online</span>
          </div>
          <div data-l="Details" className={g.dcBody}>
            <div data-l="Text block" className={g.dcInfo}>
              <span data-l="Text">Private IP: 192.168.1.2</span>
              <span data-l="Text">MAC: e49d73a41da0</span>
              <span data-l="Text">Firmware: 2.2.18</span>
            </div>
            <div data-l="Text block" className={g.dcSide}>
              <span data-l="Text"><i data-l="Icon" />22 Clients</span>
              <span data-l="Text"><i data-l="Icon" />2 Alarms</span>
              <span data-l="Text"><i data-l="Icon" />In progress</span>
            </div>
          </div>
          <div data-l="Photos" className={g.dcThumbs}>
            <span data-l="Photo" /><span data-l="Photo" /><span data-l="Photo" />
          </div>
        </div>
        {seen && (
          <div key={view} className={g.ov} aria-hidden="true">
            <i className={`${g.scan} ${view === "real" ? g.scanReal : ""}`} style={{ ["--scan" as string]: `${SCAN}ms` }} />
            {shown.map((b) => {
              const k = view === "tool" ? b.kind! : null;
              return (
                <span key={b.id} className={`${g.ovBox} ${k ? g[`k_${k}`] : g.k_real}`}
                  style={{ left: b.x, top: b.y, width: b.w, height: b.h, animationDelay: `${Math.round((b.y / H) * SCAN)}ms` }}>
                  <em>{k ? NAME[k] : b.real}</em>
                </span>
              );
            })}
          </div>
        )}
       </div>
      </div>

      <p key={view} className={g.ruleOut} aria-live="polite">
        {view === "tool"
          ? <><code>Scanned {boxes.length} layer(s) — {counts.navbar} nav bar, {counts.card} card, {counts.button} button, {counts.skipped} skipped.</code></>
          : <>One card. <b>No nav bars. No buttons.</b></>}
      </p>
    </figure>
  );
}
