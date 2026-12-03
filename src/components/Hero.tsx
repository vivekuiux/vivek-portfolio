"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import NetworkMap, { type MapMode } from "./NetworkMap";
import { Decode, Print } from "./Text";
import { person } from "@/content/site";
import { bootDelay, clamp, reducedMotion } from "@/lib/motion";

export default function Hero() {
  const [mode, setMode] = useState<MapMode>("tangled");
  const touched = useRef(false);
  const mapWrap = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const center = useRef({ cx: 0, cy: 0 });
  const onGeometry = useCallback((g: { cx: number; cy: number }) => (center.current = g), []);

  // Every project starts tangled… then the map simplifies itself once.
  useEffect(() => {
    const wait = reducedMotion() ? 0 : bootDelay() + 1100;
    const t = window.setTimeout(() => !touched.current && setMode("simple"), wait);
    return () => window.clearTimeout(t);
  }, []);

  // Dock: as the hero scrolls away, the map shrinks into the margin where the mini-map lives (desktop).
  useEffect(() => {
    const el = mapWrap.current, h = hero.current;
    if (!el || !h) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const desktop = window.innerWidth >= 1024;
      if (!desktop || reducedMotion()) {
        el.style.transform = ""; el.style.opacity = "";
        return;
      }
      const p = clamp(window.scrollY / (h.offsetHeight * 0.8), 0, 1);
      const margin = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--margin")) || 184;
      const s = 1 - 0.85 * p;
      // target: the mini-map's core node, bottom-left of the viewport, in map-local coordinates
      const mapTop = 60 - window.scrollY;
      const tx = margin * 0.35, ty = window.innerHeight - 250 - mapTop;
      const Tx = (tx - center.current.cx * s) * p, Ty = (ty - center.current.cy * s) * p;
      el.style.transform = p > 0 ? `translate(${Tx}px, ${Ty}px) scale(${s})` : "";
      el.style.opacity = String(p < 0.7 ? 1 : 1 - (p - 0.7) / 0.3);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const pick = (m: MapMode) => {
    touched.current = true;
    setMode(m);
  };

  return (
    <section className="hero" id="top" ref={hero} aria-labelledby="hero-title" data-section="top">
      <div className="hero-map" ref={mapWrap} data-note="Real topology logic: core → hubs → leaves, the same tree structure as the TELUS map.">
        <NetworkMap mode={mode} geometry={onGeometry} />
      </div>
      <div className="marg">
        <span className="num pix"><b>§1.0</b><span>start</span></span>
      </div>
      <div className="hero-copy">
        <div className="scrim" aria-hidden="true" />
        <div className="sub">
          <span className="dot" aria-hidden="true" />
          <Decode text={`${person.role} — ${person.city}, ${person.country}`} atBoot />
        </div>
        <Print as="h1" id="hero-title" className="h1" atBoot extraDelay={150} cursor data-note="Serif italic only on the idea words. One emphasis per thought.">
          I untangle <em>complex systems</em> into products people can <em>actually&nbsp;use.</em>
        </Print>
        <div className="toggle-row">
          <div className="toggle" role="group" aria-label="Network view" data-mode={mode} data-note-pos="below" data-note="This toggle is the whole pitch: every project starts tangled. My job is the right-hand state.">
            <span className="slab" aria-hidden="true" />
            <button type="button" aria-pressed={mode === "tangled"} onClick={() => pick("tangled")}>Tangled</button>
            <button type="button" aria-pressed={mode === "simple"} onClick={() => pick("simple")}>Simplified</button>
          </div>
          <span className="mono">{mode === "simple" ? "↳ how it should ship" : "↳ how every project starts"}</span>
        </div>
      </div>
    </section>
  );
}
