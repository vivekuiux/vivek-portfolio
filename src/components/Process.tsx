"use client";
import { useEffect, useRef, useState } from "react";
import Section from "./Section";
import { Decode, Print } from "./Text";
import { hops } from "@/content/site";
import { reducedMotion, useInViewOnce } from "@/lib/motion";

/** §4 Packet trace: a packet hops across the six steps once, when the section comes into view. */
export default function Process() {
  const [open, setOpen] = useState<number | null>(null);
  const [ref, seen] = useInViewOnce<HTMLDivElement>(0.4);
  const packet = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const p = packet.current;
    if (!seen || !p || reducedMotion() || !p.animate) return;
    // hop-by-hop: each segment starts decisively and stops precisely on the next hop
    const frames: Keyframe[] = [];
    for (let i = 0; i <= 6; i++) {
      const x = `${(i / 6) * 100}%`;
      frames.push({ left: x, opacity: 1, offset: i / 6 });
    }
    p.animate(frames, { duration: 2100, easing: "cubic-bezier(.6,0,.2,1)", fill: "forwards" }).onfinish = () => {
      p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: "steps(2)", fill: "forwards" });
    };
  }, [seen]);

  return (
    <Section id="process" hand="hover a hop. that's the actual job">
      <div className="sec-head">
        <Print id="process-title" className="h2">Packet <em>trace</em></Print>
        <Decode text="6 hops · 0% loss" />
      </div>
      <div className="trace" ref={ref}>
        <div className="wire" aria-hidden="true"><span className="packet" ref={packet} /></div>
        {hops.map((h, i) => (
          <button
            key={h.name}
            type="button"
            className="hop"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="meta pix"><span>hop {String(i + 1).padStart(2, "0")}</span><span>{h.ms}</span></span>
            <span className="name">{h.name}</span>
            <span className="desc">{h.text}</span>
          </button>
        ))}
      </div>
    </Section>
  );
}
