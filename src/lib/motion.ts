"use client";
// M2 "Instrument" motion helpers — see research/landing-page-blueprint.md §4 Motion.
import { useCallback, useEffect, useState } from "react";

export const LOADER_MS = 1250;

export function reducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** ms until the first-visit loader has finished (0 on repeat visits). */
export function bootDelay(): number {
  if (typeof document === "undefined") return 0;
  return document.documentElement.classList.contains("booted") ? 0 : LOADER_MS;
}

/** Fires once when the element is ~30% in view. Never re-fires (rule: sequences play once). */
export function useInViewOnce<T extends Element>(threshold = 0.3) {
  // Callback ref: observation starts whenever the element is attached, regardless of effect timing.
  const [el, setEl] = useState<T | null>(null);
  const ref = useCallback((node: T | null) => setEl(node), []);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!el || seen) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [el, seen, threshold]);
  return [ref, seen] as const;
}

const GLYPHS = "#/\\|<>01_";

/** Decode: scramble through glyphs for ~16 frames × 40ms, then resolve. Returns a cancel fn. */
export function decode(text: string, onFrame: (s: string) => void, frames = 16, step = 40): () => void {
  if (reducedMotion()) {
    onFrame(text);
    return () => {};
  }
  let f = 0;
  const id = window.setInterval(() => {
    f++;
    const shown = Math.floor((f * text.length) / frames);
    onFrame(
      text
        .split("")
        .map((ch, i) => (i < shown || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
        .join("")
    );
    if (shown >= text.length) {
      onFrame(text);
      window.clearInterval(id);
    }
  }, step);
  return () => window.clearInterval(id);
}

/** Print: reveal an element left → right in hard steps (clip-path), 900ms, steps(14). */
export function print(el: HTMLElement, delay = 0, duration = 900): Animation | null {
  if (reducedMotion() || !el.animate) return null;
  return el.animate([{ clipPath: "inset(-10% 100% -10% 0)" }, { clipPath: "inset(-10% 0% -10% 0)" }], {
    duration,
    delay,
    easing: "steps(14, end)",
    fill: "backwards",
  });
}

/** cubic-bezier(.6,0,.2,1)-like ease for JS-driven moves. */
export const easeMove = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
