"use client";
import { useEffect, useRef } from "react";
import HScroll from "./HScroll";
import { before, pains } from "@/content/case-networks";
import s from "./Case.module.css";

// Line diagrams for the case study, in the site's ink style.
// Plain words only: main switch, floor switch, WiFi point.

const INK = "#0A0A0A";

/* small building blocks */
function Wifi({ x, y, tone = INK, q = false }: { x: number; y: number; tone?: string; q?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={tone} fill="none" strokeWidth={2} strokeLinecap="round">
      <path d="M -10 -4 A 14 14 0 0 1 10 -4" />
      <path d="M -5.5 1 A 8 8 0 0 1 5.5 1" />
      <circle cx={0} cy={6} r={2.2} fill={tone} stroke="none" />
      {q && <text x={11} y={-8} className={s.dq}>?</text>}
    </g>
  );
}
function Switch({ x, y, w = 40, tone = INK, fill = "#FFFFFF" }: { x: number; y: number; w?: number; tone?: string; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-8} width={w} height={16} rx={3} fill={fill} stroke={tone} strokeWidth={2} />
      {Array.from({ length: Math.floor(w / 8) - 1 }, (_, i) => (
        <rect key={i} x={-w / 2 + 6 + i * 8} y={-2} width={4} height={4} fill={fill === INK ? "#FFFFFF" : tone} />
      ))}
    </g>
  );
}
function Person({ x, y, clip = false }: { x: number; y: number; clip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="#FFFFFF">
      <circle cx={0} cy={-30} r={8} />
      <path d="M -11 6 C -11 -12 11 -12 11 6" />
      <path d="M -5 6 L -6 22 M 5 6 L 6 22" fill="none" />
      {clip && <><rect x={8} y={-12} width={13} height={17} rx={1.5} /><path d="M 11 -6 h 7 M 11 -2 h 5" fill="none" strokeWidth={1.5} /></>}
    </g>
  );
}
function Doc({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M -16 -21 h 22 l 10 10 v 32 h -32 z" fill="#FFFFFF" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <path d="M 6 -21 v 10 h 10" fill="none" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <text x={0} y={9} textAnchor="middle" className={s.dLabelSm}>{label}</text>
    </g>
  );
}

const pauseIfReduced = (el: SVGSVGElement | null) => {
  if (el && window.matchMedia("(prefers-reduced-motion: reduce)").matches) el.pauseAnimations();
};

/* ── 1 · The problem: a building full of WiFi, checked by walking around ── */
const FLOORS = [4, 3, 2, 1];
const FY = (i: number) => 92 + i * 100; // top of each floor (i = 0 is the top floor)
const WIFI_X = [270, 360, 450, 540, 630];

export function BuildingProblem() {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => pauseIfReduced(svg.current), []);
  // the admin's walk: along each floor, then down the stairs to the next
  const walk = FLOORS.map((_, i) => {
    const y = FY(i) + 98;
    return i % 2 === 0 ? `L 250 ${y} L 650 ${y}` : `L 650 ${y} L 250 ${y}`;
  }).join(" ").replace(/^L/, "M");
  return (
    <figure className={`${s.diagram} ${s.wide}`}>
      <HScroll>
      <svg ref={svg} viewBox="0 0 1000 620" className={s.dSvg} role="img"
        aria-label="A building with four floors and five WiFi points on each floor. An IT admin with a clipboard walks every floor to check each one, and the results go into PDF and Word reports that wait for approval.">
        {/* building */}
        <path d="M 140 92 V 492 M 700 92 V 492 M 130 92 H 710" stroke={INK} strokeWidth={2.6} fill="none" />
        {FLOORS.map((f, i) => (
          <g key={f}>
            <line x1={140} x2={700} y1={FY(i) + 100} y2={FY(i) + 100} stroke={INK} strokeWidth={i === FLOORS.length - 1 ? 2.6 : 1.6} />
            <text x={120} y={FY(i) + 56} textAnchor="end" className={s.dLabel}>Floor {f}</text>
            <Switch x={182} y={FY(i) + 52} w={40} />
            {WIFI_X.map((x, j) => <Wifi key={x} x={x} y={FY(i) + 24} q={(i * 5 + j) % 4 === 1} />)}
            {/* the cable from the floor switch is hidden in the ceiling: nobody can see it */}
            <path d={`M 202 ${FY(i) + 52} H 640`} stroke="#CFCFCF" strokeWidth={1.4} strokeDasharray="2 6" fill="none" />
          </g>
        ))}
        {/* ground + server room */}
        <line x1={60} x2={940} y1={492} y2={492} stroke={INK} strokeWidth={2.6} />
        <path d="M 140 492 V 582 H 700 V 492" stroke={INK} strokeWidth={1.6} fill="none" strokeDasharray="6 5" />
        <Switch x={182} y={540} w={56} fill={INK} />
        <text x={226} y={545} className={s.dLabel}>Main switch</text>
        <text x={120} y={545} textAnchor="end" className={s.dLabel}>Server room</text>
        <path d="M 182 532 V 152" stroke="#CFCFCF" strokeWidth={1.4} strokeDasharray="2 6" fill="none" />

        {/* the admin, walking floor to floor */}
        <g>
          <Person x={0} y={-22} clip />
          <animateMotion dur="14s" repeatCount="indefinite" path={walk} rotate="0" />
        </g>

        {/* labels on the building */}
        <g className={s.dCallout}>
          <path d="M 630 116 C 680 70 730 60 760 60" />
          <text x={766} y={64}>WiFi point</text>
          <path d="M 170 136 C 150 110 130 80 110 66" />
          <text x={104} y={62} textAnchor="end">Floor switch</text>
        </g>

        {/* paperwork → the head → waiting */}
        <g>
          <Doc x={772} y={318} label="PDF" />
          <Doc x={812} y={318} label="DOC" />
          <Doc x={852} y={318} label="PDF" />
          <text x={812} y={392} textAnchor="middle" className={s.dLabelSm}>Reports</text>
          <path d="M 812 404 V 452" stroke={INK} strokeWidth={2} markerEnd="url(#arrow)" fill="none" />
          <Person x={812} y={500} />
          <text x={812} y={548} textAnchor="middle" className={s.dLabelSm}>The head</text>
          <g className={s.dWait}>
            <circle cx={760} cy={590} r={11} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
            <path d="M 760 583 V 590 L 765 593" stroke={INK} strokeWidth={2} fill="none" strokeLinecap="round" />
            <text x={778} y={595} className={s.dLabelSm}>Approved days later</text>
          </g>
          <g>
            <Doc x={0} y={0} label="DOC" />
            <animateMotion dur="14s" repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.55;0.75;1" calcMode="linear" path="M 690 200 C 740 200 790 250 812 318" />
            <animate attributeName="opacity" dur="14s" repeatCount="indefinite" values="0;0;1;1;0" keyTimes="0;0.5;0.56;0.74;0.76" />
          </g>
        </g>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={INK} />
          </marker>
        </defs>
      </svg>
      </HScroll>
    </figure>
  );
}

/* ── 2 · How it worked before: a loop that never ends ── */
const STEP_ICONS = [
  // walk: footsteps
  "M -9 -6 c -3 -6 2 -10 5 -6 c 2 3 1 8 -2 9 z M 3 4 c -3 -6 2 -10 5 -6 c 2 3 1 8 -2 9 z",
  // check: magnifier
  "M -3 -3 m -8 0 a 8 8 0 1 0 16 0 a 8 8 0 1 0 -16 0 M 3 3 L 11 11",
  // write: document with lines
  "M -9 -12 h 12 l 6 6 v 18 h -18 z M -5 -2 h 10 M -5 3 h 10 M -5 8 h 6",
  // send: paper plane
  "M -12 0 L 12 -10 L 4 12 L 0 3 z M 0 3 L 12 -10",
  // wait: hourglass
  "M -8 -12 h 16 M -8 12 h 16 M -6 -12 c 0 8 12 8 12 12 c 0 4 -12 4 -12 12 M 6 -12 c 0 8 -12 8 -12 12",
];
export function BeforeFlow() {
  const xs = before.map((_, i) => 100 + i * 200);
  return (
    <figure className={s.diagram}>
      <svg viewBox="0 0 1000 290" className={`${s.dSvg} ${s.flowSvg}`} role="img" aria-label="Before: walk to every device, check it by hand, write it up in a PDF or Word doc, send it to the head for approval, wait, and start again.">
        <defs>
          <marker id="arrow2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={INK} />
          </marker>
        </defs>
        {xs.slice(0, -1).map((x) => <path key={x} d={`M ${x + 44} 80 H ${x + 156}`} stroke={INK} strokeWidth={2} markerEnd="url(#arrow2)" />)}
        {/* the loop back to the start */}
        <path d={`M ${xs[4]} 186 C ${xs[4]} 236 ${xs[4] - 40} 244 ${xs[2]} 244 S ${xs[0]} 236 ${xs[0]} 190`} fill="none" stroke={INK} strokeWidth={2} strokeDasharray="7 6" markerEnd="url(#arrow2)" />
        <text x={xs[2]} y={272} textAnchor="middle" className={s.dLabel}>repeat for every device</text>
        {before.map((b, i) => (
          <g key={b.k} transform={`translate(${xs[i]} 80)`}>
            <circle r={40} fill="#FFFFFF" stroke={INK} strokeWidth={2.4} />
            <path d={STEP_ICONS[i]} fill="none" stroke={INK} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" transform="scale(1.3)" />
            <text y={68} textAnchor="middle" className={s.dStep}>{b.k}</text>
            <text y={90} textAnchor="middle" className={s.dLabelSm}>{b.d}</text>
          </g>
        ))}
      </svg>
      <ol className={s.flowList}>
        {before.map((b) => <li key={b.k}><b>{b.k}</b> {b.d}</li>)}
        <li className={s.flowAgain}>And again, for every device</li>
      </ol>
      <ul className={s.pains}>{pains.map((p) => <li key={p}>{p}</li>)}</ul>
    </figure>
  );
}

/* ── 3 · The solution: the building becomes a map ── */
export function BuildingToMap() {
  const floors = [4, 3, 2, 1];
  const fy = (i: number) => 70 + i * 92;
  const treeY = (i: number) => 70 + i * 100 + 30;
  return (
    <figure className={`${s.diagram} ${s.wide}`}>
      <HScroll>
      <svg viewBox="0 0 1000 520" className={s.dSvg} role="img" aria-label="On the left, the building with every WiFi point connected to its floor switch and every floor switch connected to the main switch. On the right, the same building as a map: the main switch, a branch per floor, and a dot per WiFi point.">
        <text x={60} y={36} className={s.dHead}>The building</text>
        <text x={620} y={36} className={s.dHead}>The map</text>
        {/* building, now with every connection visible */}
        <path d="M 60 70 V 438 M 420 70 V 438 M 54 70 H 426" stroke={INK} strokeWidth={2.4} fill="none" />
        <line x1={40} x2={440} y1={438} y2={438} stroke={INK} strokeWidth={2.4} />
        <path d="M 92 470 V 120" stroke={INK} strokeWidth={2} />
        <Switch x={92} y={470} w={46} fill={INK} />
        {floors.map((f, i) => (
          <g key={f}>
            <line x1={60} x2={420} y1={fy(i) + 92} y2={fy(i) + 92} stroke={INK} strokeWidth={1.4} />
            <Switch x={92} y={fy(i) + 50} w={34} />
            <path d={`M 109 ${fy(i) + 50} H 140 V ${fy(i) + 30} H 390`} stroke="#16A34A" strokeWidth={2} fill="none" />
            {[170, 225, 280, 335, 390].map((x) => <Wifi key={x} x={x} y={fy(i) + 24} tone="#16A34A" />)}
          </g>
        ))}
        {/* building → map */}
        <path d="M 470 260 H 600" stroke={INK} strokeWidth={2.4} markerEnd="url(#arrow3)" />
        <text x={535} y={246} textAnchor="middle" className={s.dLabelSm}>becomes</text>
        <defs>
          <marker id="arrow3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={INK} />
          </marker>
        </defs>
        {/* the map */}
        {floors.map((f, i) => {
          const y = treeY(i);
          return (
            <g key={f}>
              <path d={`M 690 260 C 730 260 730 ${y} 770 ${y}`} stroke={INK} strokeWidth={2} fill="none" />
              <circle cx={770} cy={y} r={11} fill="#FFFFFF" stroke={INK} strokeWidth={2.4} />
              <text x={770} y={y - 18} textAnchor="middle" className={s.dLabelSm}>Floor {f}</text>
              {[-28, -14, 0, 14, 28].map((d) => (
                <g key={d}>
                  <path d={`M 781 ${y} C 840 ${y} 850 ${y + d} 900 ${y + d}`} stroke="#8F8F8F" strokeWidth={1.4} fill="none" />
                  <circle cx={905} cy={y + d} r={5} fill="#FFFFFF" stroke="#16A34A" strokeWidth={2} />
                </g>
              ))}
            </g>
          );
        })}
        <circle cx={680} cy={260} r={14} fill={INK} />
        <text x={680} y={296} textAnchor="middle" className={s.dLabelSm}>Main switch</text>
      </svg>
      </HScroll>
      <figcaption className={s.dCap}>Every floor becomes a branch. Every WiFi point becomes a dot you can click.</figcaption>
    </figure>
  );
}
