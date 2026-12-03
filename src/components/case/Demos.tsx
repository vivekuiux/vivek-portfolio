"use client";
import { useEffect, useMemo, useState } from "react";
import NetworkCanvas from "./NetworkCanvas";
import { baseNetwork, tangleLayout, treeLayout } from "./network";

import { deviceTypes, states } from "@/content/case-networks";
import s from "./Case.module.css";

/* ── Hero: a tangle of relationships that untangles into a readable hierarchy ── */
export function HeroNetwork() {
  const nodes = useMemo(() => baseNetwork(), []);
  const tangle = useMemo(() => tangleLayout(nodes, 11), [nodes]);
  const tree = useMemo(() => treeLayout(nodes), [nodes]);
  const [solved, setSolved] = useState(false);
  useEffect(() => { const t = window.setTimeout(() => setSolved(true), 900); return () => window.clearTimeout(t); }, []);
  return (
    <div className={s.heroNet}>
      <NetworkCanvas nodes={nodes} initial={tangle} target={solved ? tree : tangle} labels={solved ? "all" : "switches"}
        ariaLabel="A tangled network of 22 devices untangles into a clear tree: one main switch, four floor switches and their devices." />
      <span className={s.heroCap}>{solved ? "Same 22 devices. Readable." : "22 devices, drawn the usual way."}</span>
    </div>
  );
}

/* ── The design language: 11 device types × 8 states ── */
const ICONS: Record<string, string> = {
  "Core switch": "M3 8h18v8H3z M6 12h1 M9 12h1 M12 12h1 M15 12h1 M18 12h1 M3 10.5h18",
  "Floor switch": "M3 9h18v6H3z M6 12h1 M9 12h1 M12 12h1 M15 12h1",
  "WiFi point": "M12 17v-0.01 M8.5 13.5a5 5 0 0 1 7 0 M5.5 10.5a9 9 0 0 1 13 0",
  Router: "M4 14h16v5H4z M8 14V9 M16 14V9 M7 6l1 3 1-3 M15 6l1 3 1-3",
  Firewall: "M4 6h16v12H4z M4 10h16 M4 14h16 M9 6v4 M15 10v4 M9 14v4",
  Server: "M5 4h14v5H5z M5 10h14v5H5z M5 16h14v4H5z M8 6.5h1 M8 12.5h1",
  Camera: "M4 9h11v7H4z M15 11l5-3v9l-5-3",
  Printer: "M7 4h10v5H7z M4 9h16v7H4z M7 14h10v6H7z",
  "TV / Display": "M3 5h18v11H3z M9 20h6 M12 16v4",
  Desktop: "M4 5h16v10H4z M8 19h8 M12 15v4",
  "Smart device": "M8 8h8v8H8z M10 4v4 M14 4v4 M10 16v4 M14 16v4 M4 10h4 M4 14h4 M16 10h4 M16 14h4",
};
export function StateExplorer() {
  const [k, setK] = useState(0);
  const st = states[k];
  return (
    <figure className={s.demo}>
      <div className={s.chips} role="radiogroup" aria-label="Network state">
        {states.map((x, i) => (
          <button key={x.k} role="radio" aria-checked={i === k} className={i === k ? s.on : ""} onClick={() => setK(i)}>
            <i style={{ background: x.c }} />{x.k}
          </button>
        ))}
      </div>
      <p className={s.stateDesc}><b>{st.k}.</b> {st.d}</p>
      <div className={s.devGrid}>
        {deviceTypes.map((d) => (
          <div key={d} className={s.dev}>
            <span className={s.devIcon} style={{ borderColor: st.c, boxShadow: `0 0 0 4px ${st.c}22` }}>
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[d]} /></svg>
            </span>
            <span className={s.devName}>{d}</span>
          </div>
        ))}
      </div>
    </figure>
  );
}

