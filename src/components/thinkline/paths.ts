// Line-art for §3: bold, iconic drawings, each ONE continuous stroke on a 1000×700 box.
// Lines are retraced (drawn over themselves) instead of cutting across a drawing,
// so there are no stray diagonals.

type Pt = [number, number];
const r1 = (n: number) => Math.round(n * 10) / 10; // round so server and client render identical paths

const bez = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t0 = 0, t1 = 1, n = 40): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = t0 + ((t1 - t0) * i) / n, u = 1 - t;
    return [
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    ] as Pt;
  });
const arc = (c: Pt, r: number, a0: number, a1: number, n = 60): Pt[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r] as Pt;
  });
const toD = (pts: Pt[]) => "M " + pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join(" L ");
const mirror = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [1000 - x, y]);

/* ── PEOPLE: a group of three (heads, necks, shoulders; the middle one in front) ── */
function people(lead: Pt[] = [[-60, 560]]): string {
  // centre person
  const cL = [[360, 560], [360, 430], [420, 372], [500, 372]] as [Pt, Pt, Pt, Pt]; // left half of the shoulders
  const cR = [[500, 372], [580, 372], [640, 430], [640, 560]] as [Pt, Pt, Pt, Pt];
  const cHead: Pt = [500, 262], cr = 66;
  // side person (left); the right one is its mirror
  const sL = [[180, 560], [180, 452], [232, 402], [300, 402]] as [Pt, Pt, Pt, Pt];
  const sR = [[300, 402], [340, 402], [372, 418], [384, 442]] as [Pt, Pt, Pt, Pt]; // ends on the centre's shoulder
  const sHead: Pt = [300, 338], sr = 46;

  const left: Pt[] = [
    ...lead,
    ...bez(...sL, 0, 0.85),
    ...arc(sHead, sr, 110, 430, 70), // head (gap at the bottom for the neck)
    ...bez(...sR, 0.15, 1),
    ...bez(...cL, 0.38, 0, 16), ...bez(...cL, 0, 0.38, 16), // retrace the front person's shoulder down & back
    ...bez(...cL, 0.38, 0.85),
    ...arc(cHead, cr, 113, 427, 80),
    ...bez(...cR, 0.15, 0.62),
  ];
  const right: Pt[] = [
    ...bez(...cR, 0.62, 1, 16), ...bez(...cR, 1, 0.62, 16),
    ...mirror(bez(...sR, 1, 0.15)),
    ...mirror(arc(sHead, sr, 430, 110, 70)),
    ...mirror(bez(...sL, 0.85, 0)),
    [1060, 560],
  ];
  return toD([...left, ...right]);
}

/* ── BEFORE: a magnifying glass over a user avatar ── */
function before(): string {
  const C: Pt = [500, 290], R = 172;
  const at = (deg: number): Pt => [C[0] + Math.cos((deg * Math.PI) / 180) * R, C[1] + Math.sin((deg * Math.PI) / 180) * R];
  // avatar: shoulders meet the lens at 140° and 40°, head above
  const sh0 = at(140), sh1 = at(40), apex: Pt = [500, 330];
  const shL = [sh0, [392, 352], [440, 330], apex] as [Pt, Pt, Pt, Pt];
  const shR = [apex, [560, 330], [608, 352], sh1] as [Pt, Pt, Pt, Pt];
  const head: Pt = [500, 258], hr = 48;
  // handle: a capsule leaving the lens at 45°
  const u: Pt = [Math.SQRT1_2, Math.SQRT1_2], nrm: Pt = [-Math.SQRT1_2, Math.SQRT1_2], w = 20, L = 200;
  const J = at(45), T: Pt = [J[0] + u[0] * L, J[1] + u[1] * L];
  const lo: Pt = [J[0] - nrm[0] * w, J[1] - nrm[1] * w], hi: Pt = [J[0] + nrm[0] * w, J[1] + nrm[1] * w];
  const pts: Pt[] = [
    [-60, 290],
    ...arc(C, R, 180, 540, 140), // the lens
    ...arc(C, R, 540, 500, 16), // retrace back to 140°
    ...bez(...shL, 0, 0.84),
    ...arc(head, hr, 116, 424, 70),
    ...bez(...shR, 0.16, 1),
    lo, [T[0] - nrm[0] * w, T[1] - nrm[1] * w],
    ...arc(T, w, -45, 135, 24), // rounded end of the handle
    hi,
    ...arc(C, R, 52, 0, 20), // back along the lens to its right edge
    [1060, 290],
  ];
  return toD(pts);
}

/* ── PIXELS: a big button, a cursor clicking it, and a click burst ── */
export const BUTTON = { x0: 210, x1: 790, y0: 250, y1: 430 }; // label is placed over this in the DOM
function pixels(): string {
  const { x0, x1, y0, y1 } = BUTTON, rr = (y1 - y0) / 2, cy = (y0 + y1) / 2;
  const tip: Pt = [700, y1];
  const k = 150;
  const cursor: Pt[] = [[0, 0], [0, 1], [0.27, 0.75], [0.44, 1.12], [0.6, 1.05], [0.43, 0.69], [0.78, 0.69], [0, 0]].map(([x, y]) => [tip[0] + x * k, tip[1] + y * k]);
  const ray = (deg: number): Pt[] => {
    const a = (deg * Math.PI) / 180;
    return [[tip[0] + Math.cos(a) * 18, tip[1] + Math.sin(a) * 18], [tip[0] + Math.cos(a) * 52, tip[1] + Math.sin(a) * 52], [tip[0] + Math.cos(a) * 18, tip[1] + Math.sin(a) * 18], tip];
  };
  const pts: Pt[] = [
    [-60, cy], [x0, cy],
    ...arc([x0 + rr, cy], rr, 180, 270, 24), // left end, upper half
    [x1 - rr, y0],
    ...arc([x1 - rr, cy], rr, 270, 450, 40), // right end
    tip,
    ...cursor, // the cursor, drawn from its tip
    ...ray(178), ...ray(152), ...ray(126), // click burst below-left of the tip
    [x0 + rr, y1],
    ...arc([x0 + rr, cy], rr, 90, 180, 24), // left end, lower half
    ...arc([x0 + rr, cy], rr, 180, 270, 24), [x1 - rr, y0], // retrace the top edge…
    ...arc([x1 - rr, cy], rr, 270, 360, 20), // …to the right end
    [1060, cy],
  ];
  return toD(pts);
}

/* ── PEOPLE BEFORE PIXELS: the same three people, standing in front of a big screen ── */
function peopleBeforePixels(): string {
  const X0 = 110, X1 = 890, Y0 = 134, Y1 = 560, bar = 178, r = 20;
  const screen: Pt[] = [
    [-60, Y1], [X0, Y1],
    [X0, Y0 + r], ...arc([X0 + r, Y0 + r], r, 180, 270, 12), // up the left edge, round the corner
    [X1 - r, Y0], ...arc([X1 - r, Y0 + r], r, 270, 360, 12), // along the top
    [X1, bar], [X0, bar], [X1, bar], // the window's title bar (drawn, then retraced)
    [X1, Y1], [X0, Y1], [180, Y1], // down the right edge, along the bottom, back to the first person
  ];
  return people(screen);
}

export const THINK_PATHS = [people(), before(), pixels(), peopleBeforePixels()];
