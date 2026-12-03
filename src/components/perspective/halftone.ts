// Turns an artwork + a word into halftone dots.
// Every view is composed on an offscreen canvas, then sampled on a grid:
// each cell becomes one dot whose size encodes how dark that cell is.

export type Dot = { gx: number; gy: number; r: number }; // grid coords (centred), radius in cells
export type View = { dots: Dot[]; cols: number; rows: number };

type Art =
  | { kind: "image"; src: string; crop: [number, number, number, number]; mask: "ellipse" | "rect"; lo: number; hi: number; gamma: number }
  | { kind: "eye"; lo: number; hi: number; gamma: number };

const CW = 900; // logical composite width

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
}

/** A procedurally drawn eye: iris fibres, pupil, catchlights, lids, lashes and a brow. */
function drawEye(ctx: CanvasRenderingContext2D, w: number, h: number) {
  let seed = 3;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cx = w / 2, cy = h * 0.62, ew = w * 0.82, eh = h * 0.5;
  const x0 = cx - ew / 2, x1 = cx + ew / 2;
  const lid = (k: number) => { // almond: upper (k=-1) and lower (k=1) lid curves
    ctx.moveTo(x0, cy);
    ctx.bezierCurveTo(cx - ew * 0.28, cy + k * eh * (k < 0 ? 0.78 : 0.5), cx + ew * 0.22, cy + k * eh * (k < 0 ? 0.8 : 0.52), x1, cy - eh * 0.04);
  };
  // brow: many short hair strokes along an arc
  ctx.strokeStyle = "rgba(20,20,20,0.75)"; ctx.lineCap = "round";
  for (let i = 0; i < 260; i++) {
    const t = rnd(), x = x0 + 30 + t * (ew - 40), y = cy - eh * 0.84 - Math.sin(t * Math.PI) * eh * 0.26 + (rnd() - 0.5) * 18;
    ctx.lineWidth = 2 + rnd() * 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 26 + rnd() * 20, y - 8 - rnd() * 10); ctx.stroke();
  }
  // lid crease
  ctx.lineWidth = 9; ctx.strokeStyle = "rgba(30,30,30,0.55)";
  ctx.beginPath(); ctx.moveTo(x0 + 40, cy - eh * 0.3); ctx.bezierCurveTo(cx - ew * 0.2, cy - eh * 0.82, cx + ew * 0.24, cy - eh * 0.8, x1 - 20, cy - eh * 0.24); ctx.stroke();
  // eyeball, clipped to the almond
  ctx.save();
  ctx.beginPath(); lid(-1); ctx.bezierCurveTo(cx + ew * 0.22, cy + eh * 0.52, cx - ew * 0.28, cy + eh * 0.5, x0, cy); ctx.closePath();
  ctx.clip();
  const white = ctx.createLinearGradient(0, cy - eh / 2, 0, cy + eh / 2);
  white.addColorStop(0, "#9A9A9A"); white.addColorStop(0.35, "#E4E4E4"); white.addColorStop(1, "#D2D2D2");
  ctx.fillStyle = white; ctx.fillRect(x0, cy - eh, ew, eh * 2);
  const ir = eh * 0.46, icx = cx + ew * 0.02, icy = cy + eh * 0.02;
  const iris = ctx.createRadialGradient(icx, icy, ir * 0.3, icx, icy, ir);
  iris.addColorStop(0, "#2A2A2A"); iris.addColorStop(0.45, "#6E6E6E"); iris.addColorStop(0.85, "#4A4A4A"); iris.addColorStop(1, "#111111");
  ctx.fillStyle = iris; ctx.beginPath(); ctx.arc(icx, icy, ir, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 320; i++) { // iris fibres
    const a = rnd() * Math.PI * 2, r0 = ir * (0.34 + rnd() * 0.1), r1 = ir * (0.7 + rnd() * 0.3);
    ctx.strokeStyle = rnd() > 0.5 ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.35)"; ctx.lineWidth = 1.5 + rnd() * 2;
    ctx.beginPath(); ctx.moveTo(icx + Math.cos(a) * r0, icy + Math.sin(a) * r0); ctx.lineTo(icx + Math.cos(a) * r1, icy + Math.sin(a) * r1); ctx.stroke();
  }
  ctx.fillStyle = "#050505"; ctx.beginPath(); ctx.arc(icx, icy, ir * 0.36, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(icx + ir * 0.32, icy - ir * 0.34, ir * 0.15, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(icx - ir * 0.3, icy + ir * 0.3, ir * 0.06, 0, Math.PI * 2); ctx.fill();
  const shade = ctx.createLinearGradient(0, cy - eh * 0.6, 0, cy); // the upper lid casts a shadow
  shade.addColorStop(0, "rgba(0,0,0,0.55)"); shade.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = shade; ctx.fillRect(x0, cy - eh, ew, eh);
  ctx.restore();
  // lid lines + lashes
  ctx.strokeStyle = "#101010"; ctx.lineWidth = 10; ctx.beginPath(); lid(-1); ctx.stroke();
  ctx.lineWidth = 4; ctx.strokeStyle = "rgba(20,20,20,0.6)"; ctx.beginPath(); lid(1); ctx.stroke();
  for (let i = 0; i < 70; i++) { // natural lashes: irregular length, angle and weight
    const t = 0.05 + rnd() * 0.9, bx = x0 + t * ew;
    const by = cy - Math.sin(t * Math.PI) * eh * 0.6 - 4;
    const len = (14 + rnd() * 26) * (0.5 + Math.sin(t * Math.PI)), lean = (t - 0.4) * 1.4 + (rnd() - 0.5) * 0.35;
    ctx.lineWidth = 2 + rnd() * 2.5; ctx.strokeStyle = "#0A0A0A";
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + lean * len * 0.3, by - len * 0.7, bx + lean * len, by - len); ctx.stroke();
  }
}

/** Compose art + word, then sample to halftone dots. */
export async function buildView(art: Art, word: string, fontFamily: string, cols: number): Promise<View> {
  // 1. art box size (logical px)
  let artW = 760, artH = 600, img: HTMLImageElement | null = null;
  if (art.kind === "image") {
    img = await loadImage(art.src);
    const [, , cw, ch] = art.crop;
    const s = Math.min(820 / cw, 740 / ch);
    artW = cw * s; artH = ch * s;
  }
  const gap = 50, wordH = 190;
  const CH = artH + gap + wordH;
  const scale = cols / CW, rows = Math.ceil(CH * scale);

  // 2. draw the composite at grid resolution (each canvas pixel = one halftone cell)
  const cv = document.createElement("canvas");
  cv.width = cols; cv.height = rows;
  const ctx = cv.getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, cols, rows);
  ctx.scale(scale, scale);
  const ax = (CW - artW) / 2;
  if (art.kind === "image" && img) {
    const [sx, sy, sw, sh] = art.crop;
    ctx.drawImage(img, sx, sy, sw, sh, ax, 0, artW, artH);
  } else {
    ctx.save(); ctx.translate(ax, 0);
    // draw the eye large, then let the grid resample it
    drawEye(ctx, artW, artH);
    ctx.restore();
  }
  ctx.fillStyle = "#0A0A0A";
  ctx.font = `600 ${wordH}px ${fontFamily}`;
  ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
  ctx.fillText(word, CW / 2, artH + gap + wordH * 0.78);

  // 3. sample: darkness → dot size, with a soft vignette around the art
  const data = ctx.getImageData(0, 0, cols, rows).data;
  const dots: Dot[] = [];
  const artBottom = artH * scale;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
      let d = 1 - lum;
      if (y < artBottom) {
        d = Math.pow(Math.max(0, Math.min(1, (d - art.lo) / (art.hi - art.lo))), art.gamma);
        // vignette so the subject floats on white
        const lx = (x - ax * scale) / (artW * scale), ly = y / artBottom; // 0..1 inside the art box
        let m = 1;
        if (art.kind === "image" && art.mask === "ellipse") {
          const e = Math.hypot((lx - 0.5) / 0.56, (ly - 0.47) / 0.58);
          m = Math.pow(Math.max(0, Math.min(1, (1 - e) / 0.5)), 1.4); // wide, soft fade: no hard edge
        } else {
          const edge = Math.min(lx, 1 - lx, ly, 1 - ly);
          m = Math.max(0, Math.min(1, edge / 0.08));
        }
        d *= m;
      }
      if (d > 0.07) dots.push({ gx: x - (cols - 1) / 2, gy: (rows - 1) / 2 - y, r: Math.min(0.62, 0.52 * Math.sqrt(d) + 0.04) });
    }
  }
  return { dots, cols, rows };
}

export const ARTS: Art[] = [
  // PEOPLE — Leonardo da Vinci, La Scapigliata (public domain)
  { kind: "image", src: "/perspective/face.jpg", crop: [80, 120, 600, 640], mask: "ellipse", lo: 0.35, hi: 0.95, gamma: 1.6 },
  // BEFORE — an eye, drawn in code
  { kind: "eye", lo: 0.04, hi: 0.92, gamma: 1 },
  // PIXELS — Michelangelo, The Creation of Adam, hands (public domain)
  { kind: "image", src: "/perspective/touch.jpg", crop: [0, 60, 539, 330], mask: "rect", lo: 0.16, hi: 0.5, gamma: 0.85 },
];
