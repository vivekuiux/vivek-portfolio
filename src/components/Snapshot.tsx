"use client";
import { useEffect, useRef } from "react";
import Section from "./Section";
import { Decode, Print } from "./Text";
import { bio, diff } from "@/content/site";
import { reducedMotion, useInViewOnce } from "@/lib/motion";

/** §6 About, as a snapshot diff (the pattern from Vivek's own topology product). */
export default function Snapshot() {
  const [ref, seen] = useInViewOnce<HTMLDivElement>(0.3);
  const list = useRef<HTMLOListElement>(null);
  // Rows are hidden by JS only (no-JS visitors see everything), then printed row by row once in view.
  useEffect(() => {
    if (!list.current || reducedMotion()) return;
    const rows = Array.from(list.current.children) as HTMLElement[];
    if (!seen) {
      rows.forEach((r) => (r.style.visibility = "hidden"));
      return;
    }
    const ids = rows.map((r, i) => window.setTimeout(() => (r.style.visibility = "visible"), 200 + i * 110));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [seen]);
  const counts = { add: diff.filter((d) => d.t === "add").length, mod: diff.filter((d) => d.t === "mod").length, rem: diff.filter((d) => d.t === "rem").length };
  const sign = { add: "+", mod: "~", rem: "−" };
  return (
    <Section id="snapshot" hand="photo + bio are drafts">
      <div className="sec-head">
        <Print id="snapshot-title" className="h2">Snapshot <em>comparison</em></Print>
        <Decode text="vivek_2021 → vivek_2026" />
      </div>
      <div className="snap">
        <div className="bio">
          <div className="photo pix" role="img" aria-label="Photo placeholder">PHOTO PENDING</div>
          {bio.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="diff" ref={ref} data-note="Borrowed from my own product: snapshot comparison, applied to myself.">
          <div className="diff-top mono">
            <span>snapshot_2021 → snapshot_2026</span>
            <span className="legend">
              <span style={{ color: "var(--online)" }}>+{counts.add} added</span>
              <span style={{ color: "var(--warn)" }}>~{counts.mod} modified</span>
              <span style={{ color: "var(--off)" }}>−{counts.rem} removed</span>
            </span>
          </div>
          <ol ref={list}>
            {diff.map((d) => (
              <li key={d.text} className={d.t}>
                <span className="s" aria-label={d.t === "add" ? "added" : d.t === "mod" ? "modified" : "removed"}>{sign[d.t]}</span>
                <span className="t">{d.text}</span>
                <small>{d.note}</small>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
