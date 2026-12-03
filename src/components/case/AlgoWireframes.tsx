import type { ReactNode } from "react";
import t from "./Tower.module.css";

// Low-fidelity wireframes of the "Add algorithm" flow, redrawn for the case study.
// Grey boxes on purpose: this is the thinking, not the final UI.

const INK = "#0A0A0A", G1 = "#E6E6E6", G2 = "#CFCFCF", G3 = "#9A9A9A", BLUE = "#2563EB";

const Bar = ({ x, y, w, h = 6, c = G2 }: { x: number; y: number; w: number; h?: number; c?: string }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />;
const Box = ({ x, y, w, h, f = "#FFFFFF", s = G2, r = 4, dash }: { x: number; y: number; w: number; h: number; f?: string; s?: string; r?: number; dash?: string }) =>
  <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={s} strokeWidth={1.4} strokeDasharray={dash} />;
const Note = ({ x, y, children, a = "start" }: { x: number; y: number; children: ReactNode; a?: "start" | "end" | "middle" }) =>
  <text x={x} y={y} textAnchor={a} className={t.wfNote}>{children}</text>;

/** the app frame every wireframe sits in */
const Frame = ({ children }: { children: ReactNode }) => (
  <g>
    <Box x={4} y={4} w={292} h={212} r={8} s={INK} />
    <path d="M 4 24 H 296" stroke={G2} strokeWidth={1.4} />
    {[14, 24, 34].map((x) => <circle key={x} cx={x} cy={14} r={3} fill={G2} />)}
    {children}
  </g>
);

const FRAMES: { k: string; d: string; art: ReactNode }[] = [
  {
    k: "Open any device", d: "Camera or SOS button: same card, same button.",
    art: (
      <Frame>
        <Bar x={16} y={36} w={90} h={8} c={INK} />
        <Bar x={16} y={50} w={56} />
        <Box x={16} y={64} w={150} h={84} f={G1} s={G1} />
        <path d="M 72 106 l 22 -14 v 28 z" fill="#FFFFFF" />
        <Box x={176} y={64} w={108} h={140} />
        <Bar x={186} y={76} w={60} c={G3} />
        <Box x={186} y={92} w={88} h={20} f={G1} s={G1} />
        <Bar x={194} y={99} w={44} />
        <Box x={186} y={176} w={88} h={20} f={INK} s={INK} r={10} />
        <text x={230} y={190} textAnchor="middle" fill="#FFFFFF" style={{ font: "600 10px var(--f-sans)" }}>+ Add algorithm</text>
        <path d="M 230 166 v -6" stroke={BLUE} strokeWidth={1.6} />
        <Note x={230} y={156} a="middle">one button</Note>
      </Frame>
    ),
  },
  {
    k: "Pick what to watch for", d: "Only what this camera can run, in plain names.",
    art: (
      <Frame>
        <Box x={30} y={36} w={240} h={168} s={INK} r={6} />
        <Bar x={44} y={48} w={120} h={8} c={INK} />
        <Box x={44} y={66} w={212} h={18} />
        <Bar x={52} y={72} w={80} />
        {["Crowd count", "Queue", "Restricted area", "Help signal", "Face match", "Mobile"].map((l, i) => (
          <g key={l}>
            <Box x={44} y={92 + i * 18} w={212} h={16} f={i === 0 ? "#EEF2FF" : "#FFFFFF"} s={i === 0 ? BLUE : G1} r={3} />
            <text x={52} y={104 + i * 18} fill={i === 0 ? BLUE : "#5A5A5A"} style={{ font: "500 9px var(--f-sans)" }}>{l}</text>
          </g>
        ))}
      </Frame>
    ),
  },
  {
    k: "Set it up the way it needs", d: "A box, a few photos, or nothing at all.",
    art: (
      <Frame>
        <Box x={30} y={36} w={240} h={168} s={INK} r={6} />
        {["Box", "Photos", "Nothing"].map((l, i) => (
          <g key={l}>
            <Box x={44 + i * 70} y={48} w={64} h={18} f={i === 0 ? INK : "#FFFFFF"} s={i === 0 ? INK : G2} r={9} />
            <text x={76 + i * 70} y={60} textAnchor="middle" fill={i === 0 ? "#FFFFFF" : "#5A5A5A"} style={{ font: "500 9px var(--f-sans)" }}>{l}</text>
          </g>
        ))}
        <Box x={44} y={76} w={212} h={112} f={G1} s={G1} />
        <circle cx={150} cy={118} r={12} fill="#FFFFFF" />
        <path d="M 126 188 C 126 146 174 146 174 188" fill="#FFFFFF" />
        <path d="M 96 96 L 206 92 L 212 168 L 92 164 Z" fill="rgba(37,99,235,0.14)" stroke={BLUE} strokeWidth={1.6} />
        {[[96, 96], [206, 92], [212, 168], [92, 164]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={3.5} fill="#FFFFFF" stroke={BLUE} strokeWidth={1.4} />)}
        <Note x={214} y={86}>drag corners</Note>
      </Frame>
    ),
  },
  {
    k: "See what will happen, then save", d: "What the pole will do when it fires, before you save.",
    art: (
      <Frame>
        <Box x={30} y={36} w={240} h={168} s={INK} r={6} />
        <Bar x={44} y={48} w={140} h={8} c={INK} />
        <Bar x={44} y={62} w={90} />
        {[["Speak", true], ["Call", true], ["Light up", false], ["Show sign", true]].map(([l, on], i) => (
          <g key={l as string}>
            <Box x={44} y={78 + i * 22} w={212} h={18} r={3} />
            <text x={52} y={90 + i * 22} fill="#3A3A3A" style={{ font: "500 9px var(--f-sans)" }}>{l as string}</text>
            <Box x={214} y={81 + i * 22} w={36} h={12} f={on ? "#E8F7EE" : G1} s={on ? "#16A34A" : G2} r={6} />
            <text x={232} y={90 + i * 22} textAnchor="middle" fill={on ? "#166534" : "#7A7A7A"} style={{ font: "500 7.5px var(--f-sans)" }}>{on ? "Auto" : "Off"}</text>
          </g>
        ))}
        <Box x={196} y={174} w={60} h={20} f={INK} s={INK} r={10} />
        <text x={226} y={188} textAnchor="middle" fill="#FFFFFF" style={{ font: "600 10px var(--f-sans)" }}>Save</text>
      </Frame>
    ),
  },
];

export default function AlgoWireframes() {
  return (
    <figure className={t.wf}>
      <ol className={t.wfRow}>
        {FRAMES.map((f, i) => (
          <li key={f.k}>
            <svg viewBox="0 0 300 220" className={t.wfSvg} role="img" aria-label={`Wireframe step ${i + 1}: ${f.k}. ${f.d}`}>{f.art}</svg>
            <p className={t.wfK}><i>{i + 1}</i>{f.k}</p>
            <p className={t.wfD}>{f.d}</p>
          </li>
        ))}
      </ol>
      <figcaption className={t.wfCap}>The flow as wireframes, redrawn for this case study.</figcaption>
    </figure>
  );
}
