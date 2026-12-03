"use client";
import { useState } from "react";
import type { Note } from "@/content/case-networks";
import HScroll from "./HScroll";
import s from "./Case.module.css";

/** A real product screen with numbered callouts. Hover a note to find it on the screen (and vice versa). */
export default function Shot({ src, w, h, alt, notes }: { src: string; w: number; h: number; alt: string; notes: Note[] }) {
  const [on, setOn] = useState<number | null>(null);
  return (
    <figure className={s.shot}>
      <HScroll>
      <div className={s.shotFrame}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={w} height={h} alt={alt} loading="lazy" decoding="async" />
        {notes.map((n, i) => (
          <button key={i} type="button" className={`${s.pin} ${on === i ? s.pinOn : ""}`} style={{ left: `${n.x}%`, top: `${n.y}%` }}
            onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)} onFocus={() => setOn(i)} onBlur={() => setOn(null)}
            aria-label={`Note ${i + 1}: ${n.t}`}>{i + 1}</button>
        ))}
      </div>
      </HScroll>
      <ol className={s.notes}>
        {notes.map((n, i) => (
          <li key={i} className={on === i ? s.noteOn : ""} onMouseEnter={() => setOn(i)} onMouseLeave={() => setOn(null)}>
            <span>{i + 1}</span>{n.t}
          </li>
        ))}
      </ol>
    </figure>
  );
}
