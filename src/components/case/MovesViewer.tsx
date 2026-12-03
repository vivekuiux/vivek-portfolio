"use client";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/case-wellness";
import w from "./Wellness.module.css";

/** The website's four moves, each with its real screen. Steps through on its own while on screen,
 *  until the visitor picks one. The WhatsApp button stays on every screen, as it does on the site. */
export default function MovesViewer() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const n = site.moves.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setI((x) => (x + 1) % n), 4500);
    return () => clearTimeout(t);
  }, [auto, seen, i, n]);

  return (
    <div ref={root} className={`${w.viewer} ${auto && seen ? w.playing : ""}`}>
      <ol className={w.vList}>
        {site.moves.map((m, k) => (
          <li key={m.k}>
            <button type="button" aria-pressed={i === k} onClick={() => { setAuto(false); setI(k); }}>
              <i>{k + 1}</i>
              <b>{m.k}</b>
              <span>{m.d}</span>
              {i === k && <em key={`${k}-${auto}`} className={w.vProgress} aria-hidden="true" />}
            </button>
          </li>
        ))}
      </ol>
      <div className={w.browser}>
        <div className={w.browserBar}><i /><i /><i /></div>
        <div className={w.vFrame}>
          {site.moves.map((m, k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={m.img.src} src={m.img.src} width={m.img.w} height={m.img.h} alt={m.img.alt} loading="lazy" decoding="async"
              className={k === i ? w.vOn : ""} aria-hidden={k !== i} />
          ))}
          <span className={w.waFloat} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFFFFF"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm4.4 12.6c-.2.5-1.1 1-1.6 1-.4.1-.9.1-1.5-.1-.3-.1-.8-.3-1.4-.5-2.4-1-4-3.5-4.1-3.7-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.3.5-.3.6-.3h.5c.1 0 .4 0 .5.4l.7 1.7c.1.1.1.3 0 .4l-.3.5-.3.3c-.1.1-.2.3-.1.5.1.2.6 1 1.3 1.6.9.8 1.6 1 1.8 1.1.2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.1.1.6-.1 1.1z" /></svg>
          </span>
        </div>
      </div>
    </div>
  );
}
