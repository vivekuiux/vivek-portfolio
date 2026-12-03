// "One Line" — every chapter is ONE continuous path that enters from the left edge
// and leaves at the right edge. All paths are resampled to the same point count so
// the line can morph between them.

export type P = [number, number];
export type Layout = { W: number; H: number; cx: number; cy: number; s: number; mobile: boolean };

export const N = 900;

export function layoutFor(W: number, H: number): Layout {
  const mobile = W < 760;
  return mobile
    ? { W, H, mobile, cx: W * 0.5, cy: H * 0.47, s: Math.min(W * 0.78, H * 0.36) }
    : { W, H, mobile, cx: W * 0.5, cy: H * 0.5, s: Math.min(W * 0.38, H * 0.44) };
}

const seg = (a: P, b: P, steps = 24): P[] =>
  Array.from({ length: steps }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / steps, a[1] + ((b[1] - a[1]) * i) / steps]);

const loop = (cx: number, cy: number, r: number, from: number, steps = 90): P[] =>
  Array.from({ length: steps + 1 }, (_, i) => {
    const a = from + (i / steps) * Math.PI * 2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  });

/** Equal arc-length resampling to n points. */
export function resample(poly: P[], n = N): P[] {
  const d = [0];
  for (let i = 1; i < poly.length; i++) d.push(d[i - 1] + Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]));
  const total = d[d.length - 1] || 1;
  const out: P[] = [];
  let j = 1;
  for (let k = 0; k < n; k++) {
    const t = (k / (n - 1)) * total;
    while (j < d.length - 1 && d[j] < t) j++;
    const span = d[j] - d[j - 1] || 1;
    const u = (t - d[j - 1]) / span;
    out.push([poly[j - 1][0] + (poly[j][0] - poly[j - 1][0]) * u, poly[j - 1][1] + (poly[j][1] - poly[j - 1][1]) * u]);
  }
  return out;
}

/** 0 · Hello: a tangled knot (every project starts as a mess of thoughts). */
function knot(L: Layout): P[] {
  const { cx, cy, s, W } = L, R = s * 0.42, n = 700;
  const f = (t: number): P => [
    cx + R * (Math.sin(3 * t) * 0.62 + Math.sin(7 * t + 1.1) * 0.3 + Math.cos(2 * t) * 0.18),
    cy + R * (Math.cos(4 * t + 0.4) * 0.6 + Math.cos(9 * t) * 0.22 + Math.sin(t) * 0.2),
  ];
  const t0 = -Math.PI / 2, t1 = t0 + Math.PI * 2;
  const pts: P[] = [...seg([-0.05 * W, cy], f(t0), 60)];
  for (let i = 0; i <= n; i++) pts.push(f(t0 + ((t1 - t0) * i) / n));
  pts.push(...seg(f(t1), [1.05 * W, cy], 60));
  return pts;
}

/** 1 · Engineer: a gear on graph paper, with its hub and a centre line. */
function gear(L: Layout): P[] {
  const { cx, cy, s, W } = L;
  const Ro = s * 0.42, Ri = Ro * 0.8, teeth = 14, step = (Math.PI * 2) / teeth;
  const pts: P[] = [...seg([-0.05 * W, cy], [cx - Ri, cy], 60)];
  for (let k = 0; k < teeth; k++) {
    const a0 = Math.PI + k * step;
    const ring = [
      [a0, Ri], [a0 + step * 0.12, Ro], [a0 + step * 0.42, Ro], [a0 + step * 0.54, Ri], [a0 + step, Ri],
    ] as const;
    for (let r = 0; r < ring.length - 1; r++) {
      const [aa, ra] = ring[r], [ab, rb] = ring[r + 1];
      for (let i = 0; i < 6; i++) {
        const u = i / 6, a = aa + (ab - aa) * u, rr = ra + (rb - ra) * u;
        pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
      }
    }
  }
  const hub = Ro * 0.28;
  pts.push(...seg([cx - Ri, cy], [cx - hub, cy], 20), ...loop(cx, cy, hub, Math.PI, 60));
  pts.push(...seg([cx - hub, cy], [1.05 * W, cy], 80)); // centre line, like a technical drawing
  return pts;
}

/** 2 · Fest posters: a loud starburst with zig-zag energy. */
function starburst(L: Layout): P[] {
  const { cx, cy, s, W } = L;
  const Ro = s * 0.46, Ri = s * 0.3, spikes = 16;
  const zig = (x0: number, x1: number, n: number): P[] =>
    Array.from({ length: n + 1 }, (_, i) => [x0 + ((x1 - x0) * i) / n, cy + (i % 2 ? -1 : 1) * s * 0.035 * (i === 0 || i === n ? 0 : 1)]);
  const pts: P[] = [];
  zig(-0.05 * W, cx - Ri, 12).forEach((p, i, a) => i < a.length - 1 && pts.push(...seg(p, a[i + 1], 6)));
  const star: P[] = [];
  for (let k = 0; k <= spikes * 3; k++) { // 1.5 turns: exits on the right, no line through the centre
    const a = Math.PI + (k / (spikes * 2)) * Math.PI * 2, r = k % 2 ? Ro : Ri;
    star.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  star.forEach((p, i) => i < star.length - 1 && pts.push(...seg(p, star[i + 1], 6)));
  zig(cx + Ri, 1.05 * W, 10).forEach((p, i, a) => i < a.length - 1 && pts.push(...seg(p, a[i + 1], 6)));
  return pts;
}

/** 3 · Self-taught UI/UX: a phone wireframe, drawn in one stroke. */
function phone(L: Layout): P[] {
  const { cx, cy, s, W } = L;
  const h = s * 0.98, w = h * 0.49, x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, r = w * 0.16, pad = w * 0.1;
  const rr: P[] = [];
  const corner = (ccx: number, ccy: number, a0: number) => {
    for (let i = 0; i <= 10; i++) { const a = a0 + (i / 10) * (Math.PI / 2); rr.push([ccx + Math.cos(a) * r, ccy + Math.sin(a) * r]); }
  };
  rr.push([x0, cy], [x0, y0 + r]);
  corner(x0 + r, y0 + r, Math.PI);
  rr.push([x1 - r, y0]);
  corner(x1 - r, y0 + r, -Math.PI / 2);
  rr.push([x1, y1 - r]);
  corner(x1 - r, y1 - r, 0);
  rr.push([x0 + r, y1]);
  corner(x0 + r, y1 - r, Math.PI / 2);
  rr.push([x0, cy]);
  const box = (ax: number, ay: number, bx: number, by: number): P[] => [[ax, ay], [bx, ay], [bx, by], [ax, by], [ax, ay]];
  const L1 = x0 + pad, R1 = x1 - pad;
  const inner: P[] = [
    [x0, y0 + h * 0.1], [R1, y0 + h * 0.1],                                // up the frame edge, then the status bar
    [R1, y0 + h * 0.17], [L1, y0 + h * 0.17], [L1, y0 + h * 0.46], [R1, y0 + h * 0.46], [R1, y0 + h * 0.17], // hero card
    [R1, y0 + h * 0.53], [L1 + w * 0.25, y0 + h * 0.53],                   // text line 1 (right → left)
    [L1 + w * 0.25, y0 + h * 0.59], [R1, y0 + h * 0.59],                   // text line 2 (left → right)
    [R1, y0 + h * 0.65], [L1 + w * 0.4, y0 + h * 0.65],                    // text line 3
    [L1 + w * 0.4, y0 + h * 0.8],
    ...box(L1, y0 + h * 0.8, R1, y0 + h * 0.88),                            // button
    [x1, y0 + h * 0.8],
  ];
  const pts: P[] = [...seg([-0.05 * W, cy], [x0, cy], 60)];
  rr.forEach((p, i) => i < rr.length - 1 && pts.push(...seg(p, rr[i + 1], 12)));
  const path = [[x0, cy] as P, ...inner];
  path.forEach((p, i) => i < path.length - 1 && pts.push(...seg(p, path[i + 1], 14)));
  pts.push(...seg([x1, y0 + h * 0.8], [1.05 * W, y0 + h * 0.8], 50));
  return pts;
}

/** 4 · Now: a cursor arrow — the designer's tool. */
function cursor(L: Layout): P[] {
  const { cx, cy, s, W } = L, k = s * 0.62;
  const shape: [number, number][] = [[0, 0], [0, 1], [0.27, 0.75], [0.44, 1.12], [0.6, 1.05], [0.43, 0.69], [0.78, 0.69], [0, 0]];
  const ox = cx - k * 0.36, oy = cy - k * 0.56;
  const poly: P[] = shape.map(([x, y]) => [ox + x * k, oy + y * k]);
  const pts: P[] = [...seg([-0.05 * W, cy], [ox, cy], 60), ...seg([ox, cy], poly[0], 20)];
  poly.forEach((p, i) => i < poly.length - 1 && pts.push(...seg(p, poly[i + 1], 30)));
  // retrace the tip → wing edge (invisible overlap), then exit right from the wing
  pts.push(...seg(poly[0], poly[6], 30), ...seg(poly[6], [1.05 * W, poly[6][1]], 60));
  return pts;
}

export function buildShapes(L: Layout): P[][] {
  return [knot(L), gear(L), starburst(L), phone(L), cursor(L)].map((p) => resample(p));
}
