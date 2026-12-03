"use client";
import { useEffect, useRef } from "react";
import s from "./Case.module.css";
import t from "./Tower.module.css";

// The design loop diagram for case study 02 (how I worked with AI).

const INK = "#0A0A0A", MUTE = "#8A8A8A";

const pauseIfReduced = (el: SVGSVGElement | null) => {
  if (el && window.matchMedia("(prefers-reduced-motion: reduce)").matches) el.pauseAnimations();
};
function useReduced() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => pauseIfReduced(ref.current), []);
  return ref;
}

/* ── 04 · how I worked with AI: the loop ── */
const LOOP = ["Look first", "Ask once", "Plan small", "Build it", "Check live", "Write why"];
export function DesignLoop() {
  const ref = useReduced();
  const cx = 380, cy = 230, R = 165;
  const pt = (i: number) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / LOOP.length;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  };
  return (
    <figure className={`${s.diagram} ${t.loopFig}`}>
      <svg ref={ref} viewBox="0 0 760 470" className={s.dSvg} role="img" aria-label="A loop of six steps: look first, ask one question, plan the smallest change, build in the prototype, check it live across four roles, write down why. Build and check repeat until clean.">
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#D4D4D4" strokeWidth={2} />
        <circle r={5} fill={INK}><animateMotion dur="9s" repeatCount="indefinite" path={`M ${cx} ${cy - R} a ${R} ${R} 0 1 1 -0.01 0`} /></circle>
        {/* build ⇄ check repeat */}
        <path d={`M ${pt(4)[0] + 24} ${pt(4)[1] + 4} Q ${cx - 70} ${cy + 150} ${pt(3)[0] - 24} ${pt(3)[1] - 8}`} fill="none" stroke={INK} strokeWidth={1.6} strokeDasharray="4 4" />
        <path d={`M ${pt(3)[0] - 24} ${pt(3)[1] - 8} l -9 -6 M ${pt(3)[0] - 24} ${pt(3)[1] - 8} l -10 4`} fill="none" stroke={INK} strokeWidth={1.6} />
        <text x={cx - 40} y={cy + 92} textAnchor="middle" className={t.loopSm}>repeat until clean</text>
        {LOOP.map((k, i) => {
          const [x, y] = pt(i);
          const right = x > cx + 5, left = x < cx - 5;
          return (
            <g key={k}>
              <circle cx={x} cy={y} r={18} fill={i === 5 ? INK : "#FFFFFF"} stroke={INK} strokeWidth={2.4} />
              <text x={x} y={y + 5} textAnchor="middle" fill={i === 5 ? "#FFFFFF" : INK} style={{ font: "500 13px var(--f-mono)" }}>{i + 1}</text>
              <text x={right ? x + 28 : left ? x - 28 : x} y={left || right ? y + 6 : y - 30} textAnchor={right ? "start" : left ? "end" : "middle"} className={t.loopL}>{k}</text>
            </g>
          );
        })}
        <text x={cx} y={cy - 18} textAnchor="middle" className={s.dHead}>Me: every call</text>
        <text x={cx} y={cy + 16} textAnchor="middle" className={s.dHead} fill={MUTE} style={{ fill: MUTE }}>AI: the typing</text>
      </svg>
    </figure>
  );
}

/* ── HERO · one smart pole → the AI computer on site → the control room ── */
const RED = "#DC2626", GREEN = "#16A34A", BLUE = "#2563EB", PURPLE = "#7C3AED";
const PARTS = [
  { y: 74, k: "Light" },
  { y: 128, k: "Camera" },
  { y: 186, k: "Speaker" },
  { y: 250, k: "Display" },
  { y: 330, k: "SOS button" },
  { y: 430, k: "Network" },
];
export function PoleHero() {
  const ref = useReduced();
  return (
    <figure className={t.poleFig}>
      <svg ref={ref} viewBox="0 0 720 520" className={s.dSvg} role="img" aria-label="A street pole with a light, camera, speaker, display, SOS button and network box, wired to a small AI computer on site, which alerts the control room.">
        <path d="M 40 496 H 700" stroke="#D4D4D4" strokeWidth={2} />
        <path d="M 190 494 V 60" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d="M 172 494 h 36" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <path d="M 190 62 C 190 46 206 40 230 40 H 252" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
        <path d="M 244 40 h 24 l -4 10 h -16 z" fill="#FFFFFF" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M 256 56 l -10 22 M 256 56 v 26 M 256 56 l 10 22" stroke="#F59E0B" strokeWidth={1.6} strokeLinecap="round" className={t.wave} />
        <path d="M 196 122 h 14 M 210 116 h 30 v 14 h -30 z" fill="#FFFFFF" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M 240 118 L 330 92 L 330 176 L 240 128 Z" fill="rgba(37,99,235,0.07)" stroke={BLUE} strokeWidth={1.2} strokeDasharray="4 4" className={t.sense} />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={300 + (i % 2) * 14} cy={118 + i * 12} r={3.4} fill={BLUE} opacity={0.75} />)}
        <path d="M 196 186 h 6 l 14 -10 v 20 l -14 -10" fill="#FFFFFF" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M 222 180 a 8 8 0 0 1 0 12 M 228 175 a 15 15 0 0 1 0 22" stroke={PURPLE} strokeWidth={1.8} fill="none" strokeLinecap="round" className={t.wave} />
        <rect x={198} y={232} width={46} height={34} rx={3} fill="#FFFFFF" stroke={INK} strokeWidth={2.4} />
        <path d="M 205 244 h 32 M 205 253 h 22" stroke="#14B8A6" strokeWidth={2.4} strokeLinecap="round" />
        <rect x={196} y={318} width={20} height={26} rx={3} fill="#FFFFFF" stroke={INK} strokeWidth={2.4} />
        <circle cx={206} cy={331} r={5} fill={RED} />
        <rect x={196} y={414} width={30} height={34} rx={3} fill="#FFFFFF" stroke={INK} strokeWidth={2.4} />
        {[0, 1, 2].map((i) => <rect key={i} x={201 + i * 8} y={428} width={4} height={4} fill={INK} />)}
        {PARTS.map((p) => (
          <g key={p.k}>
            <path d={`M 182 ${p.y} H 132`} stroke={MUTE} strokeWidth={1.1} />
            <text x={126} y={p.y + 5} textAnchor="end" className={t.heroLabel}>{p.k}</text>
          </g>
        ))}
        <path d="M 226 440 C 300 440 300 380 380 380" stroke={INK} strokeWidth={2} fill="none" strokeDasharray="5 5" />
        <circle r={4} fill={INK}><animateMotion dur="2.4s" repeatCount="indefinite" path="M 226 440 C 300 440 300 380 380 380" /></circle>
        <rect x={380} y={340} width={130} height={76} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={2.4} />
        <text x={445} y={372} textAnchor="middle" className={t.heroBox}>AI computer</text>
        <text x={445} y={396} textAnchor="middle" className={t.heroSmall}>on site</text>
        <path d="M 510 378 C 560 378 552 250 592 250" stroke={INK} strokeWidth={2} fill="none" strokeDasharray="5 5" />
        <circle r={4} fill={RED} opacity={0}><set attributeName="opacity" to="1" begin="1.2s" /><animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite" path="M 510 378 C 560 378 552 250 592 250" /></circle>
        <rect x={592} y={196} width={120} height={84} rx={6} fill="#FFFFFF" stroke={INK} strokeWidth={2.4} />
        <path d="M 652 280 v 16 M 630 298 h 44" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
        {[[614, 222, GREEN], [648, 214, GREEN], [630, 252, "#9CA3AF"], [682, 240, GREEN]].map(([x, y, c], i) => (
          <circle key={i} cx={x as number} cy={y as number} r={5.5} fill={c as string} stroke="#FFFFFF" strokeWidth={1.5} />
        ))}
        <circle cx={682} cy={240} r={8.5} fill="none" stroke={RED} strokeWidth={2} className={t.ping} />
        <text x={652} y={180} textAnchor="middle" className={t.heroLabel}>Control room</text>
      </svg>
    </figure>
  );
}
