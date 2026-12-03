"use client";
import { useState } from "react";
import Section from "./Section";
import { Decode, Print } from "./Text";
import { glassPresets } from "@/content/site";

/** §5 Lab: the exact values Vivek's Figma plugin applies, live. */
export default function GlassLab() {
  const [preset, setPreset] = useState(1);
  const [v, setV] = useState({ ...glassPresets[1] });
  const choose = (i: number) => {
    setPreset(i);
    setV({ ...glassPresets[i] });
  };
  const set = (k: "blur" | "fill" | "stroke", n: number) => {
    setPreset(-1);
    setV((o) => ({ ...o, [k]: n }));
  };
  // A rough legibility heuristic for white text on glass over a busy photo.
  const score = v.blur * 0.9 + v.fill * 1.6;
  const verdict = score >= 45 ? { t: "READABLE", c: "var(--online)" } : score >= 30 ? { t: "RISKY", c: "var(--warn)" } : { t: "UNREADABLE", c: "var(--off)" };

  const glass = {
    backdropFilter: `blur(${v.blur}px) saturate(160%)`,
    WebkitBackdropFilter: `blur(${v.blur}px) saturate(160%)`,
    background: `rgba(255,255,255,${v.fill / 100})`,
    border: `1px solid rgba(255,255,255,${v.stroke / 100})`,
  } as const;

  return (
    <Section id="lab" hand="the only place on the site with glass, on purpose">
      <div className="sec-head">
        <Print id="lab-title" className="h2">Glass <em>playground</em></Print>
        <Decode text="lab · live values" />
      </div>
      <div className="lab" data-note="Proof you can touch: the real preset values from my Liquid Glass plugin.">
        <div className="lab-stage" role="img" aria-label="A glass card over a colourful photo, styled with the values chosen on the right">
          <div className="strip pix" style={{ ...glass, borderWidth: "0 0 1px 0" }}>
            <span>nav bar</span><span>·</span><span>blur {v.blur}</span>
          </div>
          <div className="card" style={glass}>
            <span className="pix">EAP-101 · ceiling</span>
            <b>Online · 22 clients</b>
            <span>Firmware 2.2.18</span>
            <div><span className="gbtn" style={glass}>View device</span></div>
          </div>
        </div>
        <div className="lab-ctrl">
          <div>
            <p className="mono" style={{ marginBottom: 8 }}>Presets from the plugin</p>
            <div className="presets">
              {glassPresets.map((p, i) => (
                <button key={p.name} type="button" aria-pressed={preset === i} onClick={() => choose(i)}>{p.name}</button>
              ))}
            </div>
          </div>
          {(["blur", "fill", "stroke"] as const).map((k) => (
            <label key={k}>
              <span>{k === "blur" ? "Blur" : k === "fill" ? "Fill opacity" : "Stroke opacity"}</span>
              <output>{v[k]}{k === "blur" ? "px" : "%"}</output>
              <input type="range" min={0} max={60} value={v[k]} onChange={(e) => set(k, +e.target.value)} />
            </label>
          ))}
          <div className="verdict" aria-live="polite">
            <span className="dot" style={{ background: verdict.c }} aria-hidden="true" />
            <span className="pix">LEGIBILITY: {verdict.t}</span>
          </div>
        </div>
      </div>
      <p className="lab-note">
        These are the exact values my Figma plugin applies to nav bars, cards and buttons. Try making the button unreadable, then press a preset to see why the numbers are what they are.
      </p>
    </Section>
  );
}
