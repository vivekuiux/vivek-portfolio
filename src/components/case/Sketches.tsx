import type { ReactNode } from "react";

// Small line sketches of every option considered in each decision.
// Same ink style as the rest of the case study. Each is 240 × 150.

const INK = "#0A0A0A", MUTE = "#9A9A9A", GREEN = "#16A34A", RED = "#DC2626";

export type SketchId =
  | "d1-map" | "d1-dash" | "d1-overview"
  | "d2-palette" | "d2-sheet" | "d2-list"
  | "d3-web" | "d3-grid" | "d3-tree"
  | "d4-side" | "d4-log" | "d4-overlay"
  | "d5-map" | "d5-rack"
  | "d6-separate" | "d6-same";

const Dot = ({ x, y, r = 4, f = "#FFFFFF", s = INK, w = 1.8, dash }: { x: number; y: number; r?: number; f?: string; s?: string; w?: number; dash?: string }) =>
  <circle cx={x} cy={y} r={r} fill={f} stroke={s} strokeWidth={w} strokeDasharray={dash} />;
const L = ({ d, s = INK, w = 1.6, dash }: { d: string; s?: string; w?: number; dash?: string }) =>
  <path d={d} fill="none" stroke={s} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" />;
const Box = ({ x, y, w, h, r = 4 }: { x: number; y: number; w: number; h: number; r?: number }) =>
  <rect x={x} y={y} width={w} height={h} rx={r} fill="#FFFFFF" stroke={INK} strokeWidth={1.6} />;
const T = ({ x, y, t, a = "start", c = MUTE }: { x: number; y: number; t: string; a?: "start" | "middle" | "end"; c?: string }) =>
  <text x={x} y={y} textAnchor={a} fill={c} style={{ font: "400 10px var(--f-pix)" }}>{t}</text>;
const Lines = ({ x, y, n, w = 50, gap = 9 }: { x: number; y: number; n: number; w?: number; gap?: number }) =>
  <>{Array.from({ length: n }, (_, i) => <L key={i} d={`M ${x} ${y + i * gap} h ${w - (i % 2) * 14}`} s={MUTE} w={1.4} />)}</>;

/** a small tree: root on the left, three branches, two leaves each */
function MiniTree({ x = 30, y = 75, h = 40, w = 70, leaf = 4, mark }: { x?: number; y?: number; h?: number; w?: number; leaf?: number; mark?: (i: number, j: number) => { s?: string; w?: number; dash?: string } | undefined }) {
  const mids = [-h, 0, h];
  return (
    <g>
      {mids.map((m, i) => (
        <g key={i}>
          <L d={`M ${x} ${y} C ${x + w / 2} ${y} ${x + w / 2} ${y + m} ${x + w} ${y + m}`} />
          {[-10, 10].map((d, j) => {
            const mk = mark?.(i, j);
            return (
              <g key={j}>
                <L d={`M ${x + w} ${y + m} C ${x + w * 1.4} ${y + m} ${x + w * 1.4} ${y + m + d} ${x + w * 1.8} ${y + m + d}`} s={mk?.s ?? MUTE} w={mk?.w ?? 1.4} dash={mk?.dash} />
                <Dot x={x + w * 1.8 + leaf} y={y + m + d} r={leaf} s={mk?.s ?? INK} />
              </g>
            );
          })}
          <Dot x={x + w} y={y + m} r={6} />
        </g>
      ))}
      <Dot x={x} y={y} r={8} f={INK} />
    </g>
  );
}

function Floorplan({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <Box x={x} y={y} w={w} h={h} r={2} />
      <L d={`M ${x + w * 0.45} ${y} V ${y + h * 0.6} M ${x} ${y + h * 0.6} H ${x + w} M ${x + w * 0.7} ${y + h * 0.6} V ${y + h}`} w={1.2} />
    </g>
  );
}

const SKETCHES: Record<SketchId, () => ReactNode> = {
  /* 01 · where to land */
  "d1-map": () => <MiniTree x={40} />,
  "d1-dash": () => (
    <g>
      {[0, 1, 2].map((i) => <g key={i}><Box x={20 + i * 70} y={16} w={60} h={34} /><L d={`M ${30 + i * 70} 38 h 26`} w={3} /></g>)}
      {[30, 52, 74, 96, 118, 140, 162, 184, 206].map((x, i) => <rect key={x} x={x} y={130 - [30, 50, 40, 65, 45, 70, 55, 35, 60][i]} width={12} height={[30, 50, 40, 65, 45, 70, 55, 35, 60][i]} fill="#FFFFFF" stroke={INK} strokeWidth={1.4} />)}
      <L d="M 22 130 H 224" w={1.2} />
    </g>
  ),
  "d1-overview": () => (
    <g>
      <Box x={14} y={12} w={100} h={56} /><Lines x={24} y={28} n={4} w={70} />
      <Box x={126} y={12} w={100} h={56} /><Lines x={136} y={28} n={3} w={70} /><Dot x={210} y={28} r={3} s={GREEN} f={GREEN} />
      <Box x={14} y={78} w={100} h={60} /><L d="M 24 126 L 50 98 L 66 114 L 78 104 L 104 126" w={1.4} /><Dot x={90} y={92} r={4} />
      <Floorplan x={126} y={78} w={100} h={60} />
      {[[150, 92], [196, 90], [160, 124], [210, 126]].map(([a, b]) => <Dot key={`${a}`} x={a} y={b} r={3.5} s={GREEN} />)}
    </g>
  ),
  /* 02 · placing devices */
  "d2-palette": () => (
    <g>
      {[0, 1, 2, 3].map((i) => <Box key={i} x={16} y={16 + i * 30} w={24} h={22} />)}
      <Floorplan x={70} y={16} w={156} h={118} />
      {[[100, 40], [170, 52], [120, 110], [200, 112], [150, 80]].map(([a, b], i) => <g key={i}><Dot x={a} y={b} r={4} dash={i > 2 ? "2 2" : undefined} />{i > 2 && <T x={a + 7} y={b - 5} t="?" c={RED} />}</g>)}
      <L d="M 42 27 C 70 20 80 30 96 38" s={MUTE} dash="3 3" />
    </g>
  ),
  "d2-sheet": () => (
    <g>
      <Box x={14} y={22} w={80} h={104} />
      {[46, 70, 94].map((y) => <L key={y} d={`M 14 ${y} H 94`} w={1.2} />)}<L d="M 44 22 V 126" w={1.2} />
      <L d="M 102 74 H 122" w={1.8} /><path d="M 122 70 L 128 74 L 122 78 z" fill={INK} />
      <Floorplan x={136} y={22} w={92} h={104} />
      {[[150, 40], [210, 70], [160, 110], [200, 116]].map(([a, b], i) => <g key={i}><Dot x={a} y={b} r={4} dash="2 2" /><T x={a + 6} y={b - 5} t="?" c={RED} /></g>)}
    </g>
  ),
  "d2-list": () => (
    <g>
      <Box x={12} y={16} w={74} h={118} />
      {[0, 1, 2, 3].map((i) => <g key={i}><Dot x={26} y={34 + i * 26} r={4} s={i === 0 ? MUTE : INK} /><L d={`M 36 ${34 + i * 26} h 40`} s={MUTE} w={1.4} /></g>)}
      <Floorplan x={110} y={16} w={118} h={118} />
      <L d="M 30 34 C 70 0 130 10 150 44" dash="3 3" /><path d="M 146 40 L 152 47 L 154 38 z" fill={INK} />
      <Dot x={152} y={50} r={5} s={GREEN} w={2.4} />
      {[[200, 40], [140, 110], [205, 115]].map(([a, b]) => <Dot key={`${a}`} x={a} y={b} r={4} s={GREEN} />)}
    </g>
  ),
  /* 03 · the map layout */
  "d3-web": () => {
    const pts: [number, number][] = [[40, 40], [110, 30], [190, 50], [60, 110], [140, 100], [200, 120], [100, 70], [170, 80]];
    const links = [[0, 4], [1, 3], [2, 6], [5, 0], [7, 3], [6, 5], [1, 7], [4, 2]];
    return (
      <g>
        {links.map(([a, b], i) => <L key={i} d={`M ${pts[a][0]} ${pts[a][1]} L ${pts[b][0]} ${pts[b][1]}`} s={MUTE} w={1.3} />)}
        {pts.map(([x, y], i) => <Dot key={i} x={x} y={y} r={i === 6 ? 6 : 4} f={i === 6 ? INK : "#FFFFFF"} />)}
        {/* the same device, a moment ago */}
        <Dot x={40} y={130} r={6} s={RED} dash="2 2" w={1.4} />
        <L d="M 46 126 C 70 110 84 88 94 76" s={RED} dash="3 3" w={1.4} />
        <T x={22} y={146} t="it jumped" c={RED} />
      </g>
    );
  },
  "d3-grid": () => (
    <g>{Array.from({ length: 15 }, (_, i) => <Dot key={i} x={34 + (i % 5) * 43} y={34 + Math.floor(i / 5) * 40} r={6} />)}<T x={120} y={146} t="who connects to whom?" a="middle" /></g>
  ),
  "d3-tree": () => (
    <g>
      <MiniTree x={30} mark={(i, j) => (i === 1 && j === 1 ? { s: GREEN, w: 2.4 } : undefined)} />
      <T x={182} y={146} t="it stayed" a="middle" c={GREEN} />
    </g>
  ),
  /* 04 · comparing versions */
  "d4-side": () => (
    <g>
      <g transform="translate(4 20) scale(0.5)"><MiniTree x={20} y={110} h={60} w={80} /></g>
      <g transform="translate(124 20) scale(0.5)"><MiniTree x={20} y={110} h={60} w={80} /></g>
      <L d="M 100 130 H 140" dash="3 3" /><path d="M 100 126 L 94 130 L 100 134 z M 140 126 L 146 130 L 140 134 z" fill={INK} />
      <T x={120} y={146} t="spot the difference" a="middle" />
    </g>
  ),
  "d4-log": () => (
    <g>
      {[["+", GREEN], ["–", RED], ["~", "#D99A00"], ["+", GREEN], ["–", RED], ["~", "#D99A00"]].map(([c, col], i) => (
        <g key={i}><T x={22} y={30 + i * 20} t={c} c={col} /><L d={`M 36 ${26 + i * 20} h ${150 - (i % 3) * 30}`} s={MUTE} w={1.4} /></g>
      ))}
      <T x={120} y={146} t="what, but not where" a="middle" />
    </g>
  ),
  "d4-overlay": () => (
    <g>
      <MiniTree x={20} w={54} h={42} mark={(i, j) => (i === 0 && j === 0 ? { s: GREEN, w: 2.6 } : i === 2 && j === 1 ? { s: RED, w: 2, dash: "3 3" } : undefined)} />
      <Box x={170} y={24} w={60} h={102} />
      <Dot x={182} y={44} r={3.5} f={GREEN} s={GREEN} /><L d="M 190 44 h 30" s={MUTE} w={1.4} />
      <Dot x={182} y={68} r={3.5} f={RED} s={RED} /><L d="M 190 68 h 30" s={MUTE} w={1.4} />
      <Dot x={182} y={92} r={3.5} f="#D99A00" s="#D99A00" /><L d="M 190 92 h 26" s={MUTE} w={1.4} />
    </g>
  ),
  /* 05 · map vs rack */
  "d5-map": () => (
    <g><MiniTree x={40} /><T x={120} y={146} t="ports & lines" a="middle" /></g>
  ),
  "d5-rack": () => (
    <g>
      <Box x={14} y={18} w={96} h={114} />
      {[38, 58, 78, 98, 118].map((y) => <g key={y}><L d={`M 22 ${y} h 12`} w={1.4} /><L d={`M 42 ${y} h 58`} s={MUTE} w={1.4} /></g>)}
      <Box x={124} y={18} w={104} h={114} />
      {[42, 62, 82].map((y) => <rect key={y} x={144} y={y} width={64} height={12} fill="#FFFFFF" stroke={INK} strokeWidth={1.4} />)}
      <rect x={150} y={30} width={38} height={12} rx={6} fill={INK} /><rect x={170} y={100} width={44} height={12} rx={6} fill={INK} />
    </g>
  ),
  /* 06 · monitoring */
  "d6-separate": () => (
    <g>
      <Box x={12} y={22} w={100} h={104} /><g transform="translate(6 30) scale(0.5)"><MiniTree x={30} y={90} h={50} w={70} /></g>
      <Box x={128} y={22} w={100} h={104} />
      {[140, 156, 172, 188, 204].map((x, i) => <rect key={x} x={x} y={110 - [20, 40, 30, 55, 35][i]} width={10} height={[20, 40, 30, 55, 35][i]} fill="#FFFFFF" stroke={INK} strokeWidth={1.3} />)}
      <L d="M 104 140 H 136" dash="3 3" /><path d="M 104 136 L 98 140 L 104 144 z M 136 136 L 142 140 L 136 144 z" fill={INK} />
    </g>
  ),
  "d6-same": () => (
    <g>
      {[0, 1, 2, 3].map((i) => <Box key={i} x={14 + i * 54} y={10} w={48} h={22} />)}
      <g transform="translate(10 40) scale(0.72)"><MiniTree x={30} y={90} h={42} w={70} /></g>
      {/* an alert badge, pinned to the device it belongs to */}
      <g transform="translate(132 60)">
        <circle r={8} fill={RED} />
        <path d="M 0 -4.2 V 1.2" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" />
        <circle cy={4.2} r={1.2} fill="#FFFFFF" />
      </g>
    </g>
  ),
};

export default function Sketch({ id }: { id: SketchId }) {
  return (
    <svg viewBox="0 0 240 150" width="100%" aria-hidden="true" style={{ display: "block" }}>
      {SKETCHES[id]()}
    </svg>
  );
}
