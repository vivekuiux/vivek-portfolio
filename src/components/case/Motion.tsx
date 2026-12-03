"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import g from "./Glass.module.css";

// Page motion for case study 03. Native scroll only: things animate as they arrive, nothing hijacks.
// - Every direct child of a section (after the hero) rises into view.
// - Children of grids and lists arrive one after another.
// - "Watched" blocks get g.in when seen, which starts their own CSS motion.
// With reduced motion everything is shown at once.

const RM = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => { const m = window.matchMedia(RM); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };
const useReduced = () => useSyncExternalStore(subscribeRM, () => window.matchMedia(RM).matches, () => false);

const STAGGER = [g.presetRow, g.layers, g.hard, g.realPairs, g.mine, g.counted, g.beyond, g.learn, g.btnPair, g.pair, g.reports, g.time];
const WATCH = [g.anat, g.cbars, g.time, g.rule1, g.realImgs, g.last, g.shot];

export function RevealScope() {
  const reduced = useReduced();
  useEffect(() => {
    if (reduced) return;
    const page = document.querySelector("[data-glass-page]");
    if (!page) return;
    const items: Element[] = [];
    // Watched only: blocks get g.in when seen, which starts their own motion. No scroll-in effects.
    const mark = (el: Element, d = 0) => { (el as HTMLElement).style.setProperty("--d", String(d)); items.push(el); };
    const bySection = new Map<Element, Element[]>();
    page.querySelectorAll(":scope > section:not(:first-of-type) > *").forEach((el) => {
      if (STAGGER.some((c) => el.classList.contains(c))) return;
      mark(el);
    });
    STAGGER.forEach((c) => page.querySelectorAll(`.${c}`).forEach((box) => Array.from(box.children).forEach((ch, i) => mark(ch, i))));
    WATCH.forEach((c) => page.querySelectorAll(`.${c}`).forEach((el) => items.push(el)));

    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const kids = bySection.get(e.target);
      if (kids) kids.forEach((k) => k.classList.add(g.in)); else e.target.classList.add(g.in);
      io.unobserve(e.target);
    }), { threshold: 0.06, rootMargin: "0px 0px -6% 0px" });
    items.forEach((el) => io.observe(el));
    bySection.forEach((_, sec) => io.observe(sec));
    return () => io.disconnect();
  }, [reduced]);
  return null;
}

/** Counts up to a number the first time it is seen. */
export function CountUp({ to, from = 0, ms = 1400, suffix = "" }: { to: number; from?: number; ms?: number; suffix?: string }) {
  const reduced = useReduced();
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(from);
  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / ms);
        const ease = 1 - Math.pow(1 - k, 3);
        setV(Math.round(from + (to - from) * ease));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [reduced, to, from, ms]);
  return <span ref={ref} className={g.count}>{reduced ? to : v}{suffix}</span>;
}
