"use client";
import { useState } from "react";
import { HomeScreen, Phone, type HomeMode } from "./GlassScreens";
import g from "./Glass.module.css";

// The real home screen, rebuilt three ways. Flat and "glass on everything" match the team's
// Figma file; "where it belongs" is my redesign.

const MODES: { k: HomeMode; label: string; say: string }[] = [
  { k: "flat", label: "Before", say: "The flat home screen." },
  { k: "everywhere", label: "Glass everywhere", say: "Glass on every card. Almost no change." },
  { k: "right", label: "Where it belongs", say: "Solid cards. Glass bars float above." },
];

export default function GlassHero() {
  const [m, setM] = useState<HomeMode>("right");
  const cur = MODES.find((x) => x.k === m)!;
  return (
    <figure className={g.hero}>
      <div className={g.heroPhone}>
        <Phone label={`Home screen. ${cur.say}`}><HomeScreen mode={m} /></Phone>
      </div>
      <div className={`${g.seg} ${g.heroSeg}`} role="group" aria-label="Show the home screen">
        {MODES.map((x) => (<button key={x.k} type="button" aria-pressed={m === x.k} onClick={() => setM(x.k)}>{x.label}</button>))}
      </div>
      <figcaption className={g.heroSay} aria-live="polite">{cur.say}</figcaption>
    </figure>
  );
}
