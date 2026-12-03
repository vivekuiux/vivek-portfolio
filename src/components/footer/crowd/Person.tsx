// One person in the footer story: a line-art, head-and-shoulders drawing
// holding a device. Built from a seed, so everyone is different but the
// server and browser draw the same person.
//
// Each person has two faces stacked on top of each other: `.p-sad`
// (stuck with a bad interface) and `.p-happy` (fixed). CSS decides which shows.

const INK = "#0A0A0A";
const W = "#FFFFFF";
const r1 = (n: number) => Math.round(n * 10) / 10;

function rng(seed: number) {
  let a = (seed * 9301 + 49297) | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = <T,>(r: () => number, arr: readonly T[]) => arr[Math.floor(r() * arr.length)];

export type Device = "phone" | "laptop" | "tablet";

function traits(seed: number, me: boolean) {
  const r = rng(seed);
  const rx = r1(29 + r() * 7), ry = r1(36 + r() * 7), cy = r1(96 + r() * 8);
  const sw = r1(68 + r() * 22);
  const femme = !me && r() < 0.5;
  const hair = me ? "short" : femme ? pick(r, ["long", "long", "bun", "wrap", "curly", "grey", "short"] as const) : pick(r, ["short", "side", "curly", "grey", "cap", "bald", "short"] as const);
  const top = me ? "black" : femme && r() < 0.35 ? "saree" : pick(r, ["tee", "tee", "collar", "kurta", "stripes", "checks", "hoodie"] as const);
  return {
    rx, ry, cy, sw, hair, top,
    device: (me ? null : pick(r, ["phone", "phone", "phone", "laptop", "tablet"] as const)) as Device | null,
    hand: r1((r() - 0.5) * 24),
    sadMouth: pick(r, ["frown", "open", "wavy", "flat"] as const),
    happyMouth: pick(r, ["smile", "grin", "smile"] as const),
    glasses: me || r() < 0.24,
    beard: !femme && !me && r() < 0.36,
    stache: !femme && !me && r() < 0.22,
    bindi: femme && r() < 0.45,
    rings: femme && r() < 0.5,
  };
}

export default function Person({ seed, me = false }: { seed: number; me?: boolean }) {
  const t = traits(seed, me);
  const { rx, ry, cy, sw, hair, top } = t;
  const sy = r1(cy + ry + 16); // shoulder line
  const ey = cy + 4, ex = 12.5, my = ey + 26;
  const shirt = top === "black" ? INK : top === "stripes" ? "url(#crowd-stripes)" : top === "checks" ? "url(#crowd-checks)" : W;
  const onShirt = top === "black" ? W : INK;

  const torso = `M ${100 - sw} 272 C ${100 - sw} ${sy + 30} ${r1(100 - sw * 0.8)} ${sy + 4} 76 ${sy} L 124 ${sy} C ${r1(100 + sw * 0.8)} ${sy + 4} ${100 + sw} ${sy + 30} ${100 + sw} 272 Z`;
  const cap = (x = 0) =>
    `M ${100 - rx - 1} ${cy + 2 + x} C ${100 - rx - 3} ${cy - ry - 12} ${100 + rx + 3} ${cy - ry - 12} ${100 + rx + 1} ${cy + 2 + x} C ${r1(100 + rx - 4)} ${r1(cy - ry * 0.45)} ${r1(100 + rx * 0.1)} ${r1(cy - ry * 0.62)} ${r1(100 - rx * 0.5)} ${r1(cy - ry * 0.55)} C ${r1(100 - rx * 0.8)} ${r1(cy - ry * 0.5)} ${100 - rx} ${r1(cy - ry * 0.2)} ${100 - rx - 1} ${cy + 2 + x} Z`;
  const parted = `M ${100 - rx - 1} ${cy + 6} C ${100 - rx - 2} ${cy - ry - 12} ${100 + rx + 2} ${cy - ry - 12} ${100 + rx + 1} ${cy + 6} C ${100 + rx - 6} ${r1(cy - ry * 0.3)} 108 ${r1(cy - ry * 0.7)} 100 ${r1(cy - ry * 0.8)} C 92 ${r1(cy - ry * 0.7)} ${100 - rx + 6} ${r1(cy - ry * 0.3)} ${100 - rx - 1} ${cy + 6} Z`;
  // a few strands so line-art hair reads as hair
  const strands = (n: number) => Array.from({ length: n }, (_, i) => {
    const x = 100 - rx * 0.5 + (i * rx) / Math.max(1, n - 1);
    return `M ${r1(x)} ${r1(cy - ry * 0.95)} q ${4 - i * 2} 6 ${2 - i} 12`;
  }).join(" ");

  // the device, held at chest height, with forearms and hands
  const px = 100 + t.hand, py = sy + 66;
  const hands = (lx: number, ly: number, hx: number, hy: number) => (
    <>
      <path d={`M ${r1(100 - sw * 0.66)} 272 Q ${r1(100 - sw * 0.56)} ${ly + 34} ${lx - 6} ${ly + 6}`} strokeWidth={2.4} />
      <path d={`M ${r1(100 + sw * 0.66)} 272 Q ${r1(100 + sw * 0.56)} ${hy + 34} ${hx + 6} ${hy + 6}`} strokeWidth={2.4} />
      <ellipse cx={lx} cy={ly} rx={9} ry={11} fill={W} />
      <ellipse cx={hx} cy={hy} rx={9} ry={11} fill={W} />
    </>
  );
  const tilt = `rotate(${r1(t.hand * 0.4)} ${px} ${py})`;

  return (
    <svg viewBox="0 0 200 272" className="person" aria-hidden="true" overflow="visible"
      fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round">
      {hair === "long" && (
        <>
          <path fill={W} d={`M ${100 - rx - 6} ${cy} C ${100 - rx - 12} ${cy - ry - 18} ${100 + rx + 12} ${cy - ry - 18} ${100 + rx + 6} ${cy} C ${100 + rx + 10} ${cy + 40} ${100 + rx + 16} ${sy + 10} ${100 + rx + 20} ${sy + 30} L ${100 - rx - 20} ${sy + 30} C ${100 - rx - 16} ${sy + 10} ${100 - rx - 10} ${cy + 40} ${100 - rx - 6} ${cy} Z`} />
          <path d={`M ${100 - rx - 10} ${cy + 26} q -2 18 -6 30 M ${100 + rx + 10} ${cy + 26} q 2 18 6 30`} strokeWidth={1.6} />
        </>
      )}
      <rect x={88} y={cy + ry - 12} width={24} height={sy - cy - ry + 18} fill={W} stroke="none" />
      <path d={`M 88 ${cy + ry - 12} V ${sy + 4} M 112 ${cy + ry - 12} V ${sy + 4}`} />
      <path d={torso} fill={shirt} />
      {(top === "tee" || top === "black" || top === "stripes") && <path d={`M 80 ${sy} Q 100 ${sy + 22} 120 ${sy}`} stroke={onShirt} fill={top === "stripes" ? W : "none"} />}
      {(top === "collar" || top === "checks") && (
        <>
          <path d={`M 100 ${sy + 22} V 272`} />
          <path fill={W} d={`M 78 ${sy - 3} L 94 ${sy + 22} L 100 ${sy + 8} L 106 ${sy + 22} L 122 ${sy - 3}`} />
        </>
      )}
      {top === "kurta" && (
        <>
          <path fill={W} d={`M 84 ${sy - 4} Q 100 ${sy + 6} 116 ${sy - 4} L 116 ${sy + 5} Q 100 ${sy + 15} 84 ${sy + 5} Z`} />
          <path d={`M 100 ${sy + 10} V ${sy + 46}`} />
        </>
      )}
      {top === "hoodie" && <path d={`M 70 ${sy + 1} Q 100 ${sy + 34} 130 ${sy + 1} M 92 ${sy + 18} v 22 M 108 ${sy + 18} v 22`} />}
      {top === "saree" && (
        <>
          <path d={`M 82 ${sy} Q 100 ${sy + 18} 118 ${sy}`} />
          <path fill={W} d={`M ${r1(100 + sw * 0.62)} ${sy + 4} C ${r1(100 + sw * 0.3)} ${sy + 50} ${r1(100 - sw * 0.1)} ${sy + 80} ${r1(100 - sw * 0.3)} 272 L ${r1(100 + sw * 0.12)} 272 C ${r1(100 + sw * 0.3)} ${sy + 90} ${r1(100 + sw * 0.6)} ${sy + 50} ${r1(100 + sw * 0.86)} ${sy + 22} Z`} />
          <path d={`M ${r1(100 + sw * 0.72)} ${sy + 16} C ${r1(100 + sw * 0.42)} ${sy + 56} ${r1(100 + sw * 0.05)} ${sy + 86} ${r1(100 - sw * 0.14)} 272`} strokeWidth={1.8} strokeDasharray="1 6" />
        </>
      )}
      {hair === "wrap" && (
        <path fill={W} d={`M ${100 - rx - 12} ${cy} C ${100 - rx - 12} ${cy - ry - 22} ${100 + rx + 12} ${cy - ry - 22} ${100 + rx + 12} ${cy} C ${100 + rx + 14} ${cy + 50} ${r1(100 + sw * 0.6)} ${sy + 10} ${r1(100 + sw * 0.72)} 272 L ${r1(100 - sw * 0.72)} 272 C ${r1(100 - sw * 0.6)} ${sy + 10} ${100 - rx - 14} ${cy + 50} ${100 - rx - 12} ${cy} Z`} />
      )}

      {/* device + hands */}
      {t.device === "phone" && (
        <g>
          <rect x={px - 17} y={py - 28} width={34} height={56} rx={6} fill={W} transform={tilt} />
          <path d={`M ${px - 5} ${py - 23} h 10`} strokeWidth={2} transform={tilt} />
          {hands(px - 18, py + 12, px + 18, py + 8)}
        </g>
      )}
      {t.device === "tablet" && (
        <g>
          <rect x={px - 40} y={py - 24} width={80} height={54} rx={6} fill={W} />
          {hands(px - 42, py + 6, px + 42, py + 6)}
        </g>
      )}
      {t.device === "laptop" && (
        <g>
          <path fill={W} d={`M 46 272 L 56 ${sy + 64} L 144 ${sy + 64} L 154 272 Z`} />
          <circle cx={100} cy={r1((sy + 64 + 272) / 2)} r={6} />
        </g>
      )}

      {hair !== "wrap" && <><ellipse cx={100 - rx} cy={cy + 6} rx={7} ry={10} fill={W} /><ellipse cx={100 + rx} cy={cy + 6} rx={7} ry={10} fill={W} /></>}
      <ellipse cx={100} cy={cy} rx={rx} ry={ry} fill={W} />
      {t.rings && hair !== "wrap" && <><circle cx={100 - rx - 1} cy={cy + 19} r={3.2} fill={W} strokeWidth={2} /><circle cx={100 + rx + 1} cy={cy + 19} r={3.2} fill={W} strokeWidth={2} /></>}

      {/* hair, in outline */}
      {hair === "short" && <><path fill={me ? INK : W} d={cap()} />{!me && <path d={strands(3)} strokeWidth={1.6} />}</>}
      {hair === "side" && <><path fill={W} transform="matrix(-1 0 0 1 200 0)" d={cap(-2)} /><path d={strands(3)} strokeWidth={1.6} /></>}
      {hair === "grey" && <><path fill={W} d={cap()} /><path d={`M 84 ${r1(cy - ry * 0.75)} q 6 -6 12 -2 M 100 ${r1(cy - ry * 0.85)} q 6 -6 12 -2`} strokeWidth={1.6} /></>}
      {hair === "bald" && <path d={`M ${100 - rx - 1} ${cy - 2} q -2 -14 8 -20 M ${100 + rx + 1} ${cy - 2} q 2 -14 -8 -20`} strokeWidth={4} />}
      {hair === "curly" && (
        <>
          <path fill={W} d={cap()} />
          {Array.from({ length: 8 }, (_, i) => {
            const a = ((196 + i * 21) * Math.PI) / 180;
            return <circle key={i} cx={r1(100 + Math.cos(a) * (rx + 1))} cy={r1(cy - 4 + Math.sin(a) * (ry + 1))} r={r1(10 + (i % 3) * 1.6)} fill={W} />;
          })}
        </>
      )}
      {(hair === "long" || hair === "bun") && <><path fill={W} d={parted} /><path d={`M 100 ${r1(cy - ry * 0.8)} q -14 4 -22 18 M 100 ${r1(cy - ry * 0.8)} q 14 4 22 18`} strokeWidth={1.6} /></>}
      {hair === "bun" && <><circle cx={100} cy={cy - ry - 10} r={15} fill={W} /><path d={`M 92 ${cy - ry - 12} q 8 -6 16 0`} strokeWidth={1.6} /></>}
      {hair === "cap" && (
        <>
          <path fill={W} d={cap()} />
          <path fill={W} d={`M ${100 - rx - 2} ${r1(cy - ry * 0.32)} C ${100 - rx} ${cy - ry - 16} ${100 + rx} ${cy - ry - 16} ${100 + rx + 2} ${r1(cy - ry * 0.32)} Z`} />
          <path d={`M ${100 - rx - 2} ${r1(cy - ry * 0.32)} Q 100 ${r1(cy - ry * 0.12)} ${100 + rx + 28} ${r1(cy - ry * 0.42)}`} strokeWidth={4} />
        </>
      )}

      {/* face: shared bits */}
      {t.beard && <path fill={W} d={`M ${100 - rx + 2} ${cy + 4} C ${100 - rx + 2} ${cy + ry + 8} ${100 + rx - 2} ${cy + ry + 8} ${100 + rx - 2} ${cy + 4} C ${100 + rx - 8} ${r1(cy + ry * 0.45)} 112 ${my - 8} 100 ${my - 8} C 88 ${my - 8} ${100 - rx + 8} ${r1(cy + ry * 0.45)} ${100 - rx + 2} ${cy + 4} Z`} />}
      {t.stache && <path fill={W} d={`M 88 ${my - 2} Q 100 ${my - 11} 112 ${my - 2} Q 100 ${my - 5} 88 ${my - 2} Z`} strokeWidth={2} />}
      <path d={`M 99 ${ey + 6} Q 94 ${ey + 15} 101 ${ey + 16}`} strokeWidth={2.2} />
      {t.bindi && <circle cx={100} cy={ey - 16} r={2.6} fill={INK} stroke="none" />}

      {/* STUCK */}
      <g className="p-sad" strokeWidth={2.6}>
        <path d={`M ${100 - ex - 6} ${ey - 10} L ${100 - ex + 5} ${ey - 16} M ${100 + ex + 6} ${ey - 10} L ${100 + ex - 5} ${ey - 16}`} />
        <circle cx={100 - ex} cy={ey + 1} r={3.2} fill={INK} stroke="none" /><circle cx={100 + ex} cy={ey + 1} r={3.2} fill={INK} stroke="none" />
        {t.sadMouth === "frown" && <path d={`M 91 ${my + 4} Q 100 ${my - 3} 109 ${my + 4}`} />}
        {t.sadMouth === "open" && <ellipse cx={100} cy={my + 2} rx={4.5} ry={6} fill={W} />}
        {t.sadMouth === "wavy" && <path d={`M 90 ${my + 2} q 3.2 -4 6.5 0 t 6.5 0 t 6.5 0`} />}
        {t.sadMouth === "flat" && <path d={`M 92 ${my + 2} L 108 ${my + 2}`} />}
        {/* sweat drop + stress marks */}
        <path d={`M ${100 + rx + 4} ${r1(cy - ry * 0.5)} q 4 7 0 10 q -4 -3 0 -10 Z`} strokeWidth={1.8} fill={W} />
        <path d={`M ${100 - rx - 10} ${r1(cy - ry * 0.7)} l -9 -6 M ${100 - rx - 6} ${r1(cy - ry * 0.95)} l -5 -9 M ${100 - rx - 14} ${r1(cy - ry * 0.4)} l -10 -2`} strokeWidth={2.2} />
      </g>
      {/* FIXED */}
      <g className="p-happy" strokeWidth={2.6}>
        <path d={`M ${100 - ex - 6} ${ey - 12} Q ${100 - ex} ${ey - 16} ${100 - ex + 6} ${ey - 12} M ${100 + ex - 6} ${ey - 12} Q ${100 + ex} ${ey - 16} ${100 + ex + 6} ${ey - 12}`} />
        <path d={`M ${100 - ex - 5} ${ey + 2} Q ${100 - ex} ${ey - 4} ${100 - ex + 5} ${ey + 2} M ${100 + ex - 5} ${ey + 2} Q ${100 + ex} ${ey - 4} ${100 + ex + 5} ${ey + 2}`} />
        {t.happyMouth === "grin" ? (
          <><path d={`M 89 ${my - 1} Q 100 ${my + 13} 111 ${my - 1} Z`} fill={W} /><path d={`M 91 ${my + 1} L 109 ${my + 1}`} strokeWidth={1.4} /></>
        ) : <path d={`M 89 ${my} Q 100 ${my + 9} 111 ${my}`} />}
      </g>

      {t.glasses && <path fill="none" strokeWidth={2.4} d={`M ${100 - ex - 9.5} ${ey} a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0 M ${100 + ex - 9.5} ${ey} a 9.5 9.5 0 1 0 19 0 a 9.5 9.5 0 1 0 -19 0 M ${100 - ex + 9.5} ${ey} Q 100 ${ey - 3} ${100 + ex - 9.5} ${ey} M ${100 - ex - 9.5} ${ey - 1} L ${100 - rx} ${ey - 3} M ${100 + ex + 9.5} ${ey - 1} L ${100 + rx} ${ey - 3}`} />}
    </svg>
  );
}

/** Shared fills for the crowd (stripes, checks). Render once on the page. */
export function CrowdDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <pattern id="crowd-stripes" width="10" height="14" patternUnits="userSpaceOnUse">
          <rect width="10" height="14" fill="#FFFFFF" /><path d="M 0 3 H 10" stroke={INK} strokeWidth={2} />
        </pattern>
        <pattern id="crowd-checks" width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="#FFFFFF" />
          <path d="M 0 4 H 18 M 4 0 V 18" stroke={INK} strokeWidth={1.4} />
          <path d="M 0 12 H 18 M 12 0 V 18" stroke={INK} strokeWidth={0.7} />
        </pattern>
      </defs>
    </svg>
  );
}
