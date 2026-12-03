// Six vector "layers" of Vivek's process. Each is drawn on a 1600×1000 canvas.
// The centre rect (640,400 → 960,600) is the HOLE: the next layer lives inside it,
// so zooming 5× into the hole lands exactly on the next layer.
import type { ReactNode } from "react";

export const CW = 1600, CH = 1000, Z = 5;
export const HOLE = { x: 640, y: 400, w: 320, h: 200 };

const INK = "#0A0A0A", MUTE = "#9A9A9A", SEL = "#0D99FF";
const hand = { fontFamily: "var(--font-serif), Georgia, serif", fontStyle: "italic" as const };
const sans = { fontFamily: "var(--font-sans), system-ui, sans-serif" };
const mono = { fontFamily: "var(--font-mono), monospace" };

/* ───────── 0 · LISTEN: a research wall of sticky notes ───────── */
const QUOTES = [
  "I gave up at step 3", "where's the price?", "too many clicks", "I book on WhatsApp",
  "what does this icon do?", "I export it to Excel", "login again??", "need it on my phone",
  "slow on mobile data", "who changed this?", "just show me status", "text is too small",
  "I asked a colleague", "can't find settings",
];
const TINTS = ["#FFF6CC", "#E3F0FF", "#E6F7EC", "#FFE6EE"];
const SPOTS: [number, number, number][] = [
  [120, 110, -6], [330, 80, 4], [560, 120, -3], [1040, 90, 5], [1240, 150, -5], [1420, 250, 3],
  [90, 430, 5], [300, 380, -4], [1180, 400, 4], [1400, 450, -6],
  [600, 740, -3], [840, 770, 6], [1100, 760, -4], [1350, 780, 5],
];
function Listen() {
  return (
    <g>
      {SPOTS.map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <rect x="0" y="0" width="170" height="140" fill={TINTS[i % 4]} filter="url(#sh)" />
          <text x="16" y="38" fontSize="20" fill={INK} style={hand}>
            {QUOTES[i].length > 16 ? (<><tspan x="16">{QUOTES[i].slice(0, QUOTES[i].lastIndexOf(" ", 16))}</tspan><tspan x="16" dy="26">{QUOTES[i].slice(QUOTES[i].lastIndexOf(" ", 16) + 1)}</tspan></>) : QUOTES[i]}
          </text>
        </g>
      ))}
      {/* the note we zoom into */}
      <rect x={HOLE.x} y={HOLE.y} width={HOLE.w} height={HOLE.h} fill="#FFF6CC" filter="url(#sh)" />
      <path d="M 1010 330 C 990 360, 980 380, 965 395" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 958 380 L 965 396 L 980 388" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="1018" y="326" fontSize="30" fill={INK} style={hand}>this one.</text>
    </g>
  );
}

/* ───────── 1 · SKETCH: pen on the sticky note ───────── */
function Sketch() {
  const phone = (x: number, y: number, label: string, cross = false) => (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width="110" height="200" rx="16" stroke={INK} strokeWidth="3" fill="none" />
      <line x1="18" y1="40" x2="92" y2="40" stroke={INK} strokeWidth="2.5" />
      <line x1="18" y1="62" x2="70" y2="62" stroke={INK} strokeWidth="2.5" />
      <rect x="18" y="140" width="74" height="30" rx="8" stroke={INK} strokeWidth="2.5" fill="none" />
      <text x="40" y="232" fontSize="26" fill={INK} style={hand}>{label}</text>
      {cross && <path d="M -10 -10 L 120 210 M 120 -10 L -10 210" stroke="#D6452B" strokeWidth="4" strokeLinecap="round" />}
    </g>
  );
  return (
    <g>
      {phone(70, 150, "1")}{phone(230, 150, "2")}{phone(390, 150, "3", true)}
      <path d="M 186 250 L 222 250 M 212 240 L 222 250 L 212 260" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 346 250 L 382 250 M 372 240 L 382 250 L 372 260" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <text x="90" y="460" fontSize="30" fill={INK} style={hand}>3 steps → 1?</text>
      {/* the sketched browser: its viewport is the hole */}
      <rect x="600" y="360" width="400" height="260" rx="14" stroke={INK} strokeWidth="3.5" fill="none" />
      <circle cx="624" cy="381" r="6" stroke={INK} strokeWidth="2.5" fill="none" />
      <circle cx="644" cy="381" r="6" stroke={INK} strokeWidth="2.5" fill="none" />
      <circle cx="664" cy="381" r="6" stroke={INK} strokeWidth="2.5" fill="none" />
      <rect x={HOLE.x} y={HOLE.y} width={HOLE.w} height={HOLE.h} fill="#FFFFFF" />
      <text x="1080" y="190" fontSize="34" fill={INK} style={hand}>must have:</text>
      {["price up front", "status at a glance", "one screen, one job"].map((t, i) => (
        <g key={t} transform={`translate(1080 ${240 + i * 56})`}>
          <rect x="0" y="-22" width="26" height="26" stroke={INK} strokeWidth="2.5" fill="none" />
          <path d="M 4 -10 L 12 0 L 26 -26" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
          <text x="42" y="0" fontSize="28" fill={INK} style={hand}>{t}</text>
        </g>
      ))}
      <path d="M 120 760 C 300 700, 420 860, 620 780 S 900 700, 1060 800 S 1380 860, 1500 760" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <text x="1160" y="700" fontSize="30" fill={INK} style={hand}>ask users again ↺</text>
      <circle cx="530" cy="250" r="70" stroke="#D6452B" strokeWidth="3" fill="none" strokeDasharray="0" />
      <text x="470" y="360" fontSize="26" fill="#D6452B" style={hand}>drop-off!</text>
    </g>
  );
}

/* ───────── 2 · STRUCTURE: a grey wireframe ───────── */
function Structure() {
  const bar = (x: number, y: number, w: number, c = "#D9D9D9") => <rect x={x} y={y} width={w} height="12" rx="6" fill={c} />;
  const card = (x: number, y: number, w: number, h: number) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill="#F3F3F3" />
      {bar(x + 20, y + 24, w * 0.5, "#BDBDBD")}{bar(x + 20, y + 48, w * 0.7)}{bar(x + 20, y + 68, w * 0.4)}
    </g>
  );
  return (
    <g>
      <rect x="0" y="0" width={CW} height="72" fill="#FAFAFA" />
      <rect x="40" y="24" width="120" height="24" rx="6" fill="#CFCFCF" />
      {bar(1200, 30, 80)}{bar(1300, 30, 80)}{bar(1400, 30, 80)}
      <line x1="0" y1="72" x2={CW} y2="72" stroke="#E6E6E6" strokeWidth="2" />
      <rect x="0" y="72" width="260" height={CH - 72} fill="#FAFAFA" />
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}>{bar(40, 130 + i * 56, 140 + (i % 2) * 30)}</g>)}
      <rect x="300" y="110" width="520" height="34" rx="8" fill="#E2E2E2" />
      {card(300, 180, 300, 200)}{card(300, 400, 300, 200)}{card(300, 620, 300, 200)}
      {card(1000, 180, 300, 200)}{card(1000, 620, 300, 200)}
      {card(1320, 180, 240, 640)}
      {card(640, 180, 320, 200)}{card(640, 620, 320, 200)}
      {/* selected card = the hole */}
      <rect x={HOLE.x} y={HOLE.y} width={HOLE.w} height={HOLE.h} fill="#F4F7FF" />
      <rect x={HOLE.x - 3} y={HOLE.y - 3} width={HOLE.w + 6} height={HOLE.h + 6} fill="none" stroke={SEL} strokeWidth="3" />
      {[[HOLE.x, HOLE.y], [HOLE.x + HOLE.w, HOLE.y], [HOLE.x, HOLE.y + HOLE.h], [HOLE.x + HOLE.w, HOLE.y + HOLE.h]].map(([x, y], i) => (
        <rect key={i} x={x - 7} y={y - 7} width="14" height="14" fill="#FFF" stroke={SEL} strokeWidth="3" />
      ))}
      <rect x="752" y="612" width="96" height="26" rx="5" fill={SEL} />
      <text x="800" y="631" fontSize="15" fill="#FFF" textAnchor="middle" style={mono}>320 × 200</text>
    </g>
  );
}

/* ───────── 3 · SYSTEMIZE: component spec with redlines + tokens ───────── */
function Systemize() {
  const chip = (x: number, y: number, t: string) => (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width={t.length * 11 + 30} height="40" rx="20" fill="#FFFFFF" stroke="#D6DEF2" strokeWidth="2" />
      <text x="15" y="26" fontSize="17" fill={INK} style={mono}>{t}</text>
    </g>
  );
  const red = "#E8485F";
  return (
    <g>
      <text x="640" y="350" fontSize="22" fill={MUTE} style={sans}>Card / Default</text>
      {/* hole = the component itself */}
      <rect x={HOLE.x} y={HOLE.y} width={HOLE.w} height={HOLE.h} fill="#FFFFFF" />
      {/* redlines */}
      <line x1={HOLE.x} y1="640" x2={HOLE.x + HOLE.w} y2="640" stroke={red} strokeWidth="2" />
      <line x1={HOLE.x} y1="630" x2={HOLE.x} y2="650" stroke={red} strokeWidth="2" />
      <line x1={HOLE.x + HOLE.w} y1="630" x2={HOLE.x + HOLE.w} y2="650" stroke={red} strokeWidth="2" />
      <rect x="772" y="628" width="56" height="24" rx="4" fill={red} /><text x="800" y="645" fontSize="15" fill="#FFF" textAnchor="middle" style={mono}>320</text>
      <line x1="1000" y1={HOLE.y} x2="1000" y2={HOLE.y + HOLE.h} stroke={red} strokeWidth="2" />
      <line x1="990" y1={HOLE.y} x2="1010" y2={HOLE.y} stroke={red} strokeWidth="2" />
      <line x1="990" y1={HOLE.y + HOLE.h} x2="1010" y2={HOLE.y + HOLE.h} stroke={red} strokeWidth="2" />
      <rect x="1012" y="488" width="56" height="24" rx="4" fill={red} /><text x="1040" y="505" fontSize="15" fill="#FFF" textAnchor="middle" style={mono}>200</text>
      {chip(140, 170, "radius / 16")}{chip(140, 240, "space / 6 · 24px")}{chip(140, 310, "ink / 900")}
      {chip(1160, 170, "surface / 0")}{chip(1160, 240, "shadow / 2")}{chip(1160, 310, "type / body-m")}
      {/* variants */}
      {[["Hover", 140], ["Selected", 1160]].map(([l, x]) => (
        <g key={l as string} transform={`translate(${x} 470)`}>
          <rect x="0" y="0" width="300" height="186" rx="16" fill="#FFF" stroke={l === "Selected" ? SEL : "#D6DEF2"} strokeWidth={l === "Selected" ? 3 : 2} />
          <rect x="24" y="28" width="150" height="14" rx="7" fill="#CFD6E6" /><rect x="24" y="56" width="220" height="12" rx="6" fill="#E3E8F3" />
          <text x="0" y="-16" fontSize="22" fill={MUTE} style={sans}>Card / {l}</text>
        </g>
      ))}
      <text x="1010" y="880" fontSize="32" fill={INK} style={hand}>the hundredth screen = the first.</text>
    </g>
  );
}

/* ───────── 4 · PROTOTYPE: a polished hi-fi screen ───────── */
function Prototype() {
  return (
    <g>
      <rect x="0" y="0" width={CW} height="80" fill="#FFFFFF" />
      <circle cx="64" cy="40" r="16" fill={INK} />
      <text x="94" y="48" fontSize="24" fontWeight="600" fill={INK} style={sans}>Studio</text>
      <rect x="1060" y="20" width="180" height="40" rx="20" fill={INK} />
      <text x="1150" y="46" fontSize="17" fill="#FFF" textAnchor="middle" style={sans}>New booking</text>
      <line x1="0" y1="80" x2={CW} y2="80" stroke="#EEEEEE" strokeWidth="2" />
      <text x="140" y="190" fontSize="56" fontWeight="600" fill={INK} style={sans}>Good morning</text>
      <text x="140" y="236" fontSize="24" fill={MUTE} style={sans}>Three sessions today. Nothing overdue.</text>
      {[["Today", "3"], ["This week", "14"], ["Rating", "4.9"]].map(([k, v], i) => (
        <g key={k} transform={`translate(${140 + i * 160} 300)`}>
          <text x="0" y="0" fontSize="20" fill={MUTE} style={sans}>{k}</text>
          <text x="0" y="46" fontSize="40" fontWeight="600" fill={INK} style={sans}>{v}</text>
        </g>
      ))}
      {/* chart card = the hole */}
      <rect x={HOLE.x - 24} y={HOLE.y - 56} width={HOLE.w + 48} height={HOLE.h + 80} rx="24" fill="#FFFFFF" stroke="#EEEEEE" strokeWidth="2" />
      <text x={HOLE.x} y={HOLE.y - 18} fontSize="20" fill={MUTE} style={sans}>Bookings</text>
      <rect x={HOLE.x} y={HOLE.y} width={HOLE.w} height={HOLE.h} fill="#FFFFFF" />
      {/* list */}
      {["Hydration drip · 10:00", "Consultation · 13:30", "Booster shot · 17:00"].map((t, i) => (
        <g key={t} transform={`translate(1100 ${330 + i * 96})`}>
          <rect x="0" y="0" width="400" height="76" rx="18" fill="#F7F7F7" />
          <circle cx="40" cy="38" r="16" fill={["#FFE6EE", "#E3F0FF", "#E6F7EC"][i]} />
          <text x="72" y="45" fontSize="21" fill={INK} style={sans}>{t}</text>
        </g>
      ))}
      <rect x="1100" y="640" width="400" height="84" rx="22" fill={INK} />
      <text x="1300" y="691" fontSize="24" fill="#FFF" textAnchor="middle" style={sans}>Confirm booking</text>
    </g>
  );
}

/* ───────── 5 · SHIP: the line goes up ───────── */
function Ship() {
  return (
    <g>
      <path d="M 80 820 C 300 800, 420 780, 560 700 S 800 640, 940 520 S 1180 360, 1440 290" stroke={INK} strokeWidth="8" fill="none" strokeLinecap="round" />
      <circle cx="1440" cy="290" r="18" fill={INK} />
      <text x="1230" y="250" fontSize="34" fill={INK} style={hand}>v1.0 · live</text>
      <g transform="translate(140 200)">
        <circle cx="70" cy="70" r="70" fill="#E6F7EC" />
        <path d="M 38 72 L 62 96 L 104 46" stroke="#12A150" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {Array.from({ length: 26 }, (_, i) => (
        <rect key={i} x={(i * 137) % 1500 + 40} y={(i * 89) % 520 + 60} width="12" height="22" rx="3"
          fill={TINTS[i % 4] === "#FFF6CC" ? "#F2C200" : ["#0D99FF", "#12A150", "#E0338A"][i % 3]} transform={`rotate(${(i * 37) % 90} ${(i * 137) % 1500 + 46} ${(i * 89) % 520 + 71})`} opacity="0.85" />
      ))}
      <g transform="translate(1180 700) rotate(-4)">
        <rect x="0" y="0" width="300" height="150" fill="#FFF6CC" filter="url(#sh)" />
        <text x="22" y="62" fontSize="28" fill={INK} style={hand}>now… what do</text>
        <text x="22" y="100" fontSize="28" fill={INK} style={hand}>users say? ↺</text>
      </g>
    </g>
  );
}

export const LAYERS: { bg: string; art: ReactNode }[] = [
  { bg: "#FFFFFF", art: <Listen /> },
  { bg: "#FFF6CC", art: <Sketch /> },
  { bg: "#FFFFFF", art: <Structure /> },
  { bg: "#F4F7FF", art: <Systemize /> },
  { bg: "#FFFFFF", art: <Prototype /> },
  { bg: "#FFFFFF", art: <Ship /> },
];
