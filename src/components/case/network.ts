// A small, realistic network for the case-study demos:
// one main switch, four floor switches, and their devices.

export type Kind = "mdf" | "idf" | "dev";
export type Node = { id: string; label: string; kind: Kind; parent?: string };
export type Pos = { x: number; y: number };

export const W = 1000, H = 560;

const IDFS = [
  { id: "east", label: "Floor 1 switch", devs: ["WiFi-101", "TV-Lobby", "WiFi-102", "Camera-1"] },
  { id: "west", label: "Floor 2 switch", devs: ["WiFi-201", "WiFi-lobby", "Desktop-1", "WiFi-202", "TV-2"] },
  { id: "south", label: "Floor 3 switch", devs: ["WiFi-301", "Printer", "WiFi-302", "Desktop-3"] },
  { id: "ware", label: "Floor 4 switch", devs: ["Camera-4", "WiFi-401", "WiFi-402", "TV-4"] },
];

export function baseNetwork(): Node[] {
  const nodes: Node[] = [{ id: "mdf", label: "Main switch", kind: "mdf" }];
  IDFS.forEach((f) => {
    nodes.push({ id: f.id, label: f.label, kind: "idf", parent: "mdf" });
    f.devs.forEach((d) => nodes.push({ id: `${f.id}:${d}`, label: d, kind: "dev", parent: f.id }));
  });
  return nodes;
}

/** Tree: main switch on the left, floor switches in the middle, devices on the right. */
export function treeLayout(nodes: Node[]): Record<string, Pos> {
  const pos: Record<string, Pos> = { mdf: { x: 80, y: H / 2 } };
  const idfs = nodes.filter((n) => n.kind === "idf");
  const total = nodes.filter((n) => n.kind === "dev").length + idfs.length * 0.9;
  let cursor = 34;
  const step = (H - 68) / total;
  idfs.forEach((f) => {
    const kids = nodes.filter((n) => n.parent === f.id);
    const span = kids.length * step;
    const mid = cursor + span / 2;
    pos[f.id] = { x: 420, y: mid };
    kids.forEach((k, i) => { pos[k.id] = { x: 800, y: cursor + step * (i + 0.5) }; });
    cursor += span + step * 0.9;
  });
  return pos;
}

function rng(seed: number) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** What a force-directed layout feels like after a data change: everything lands somewhere new. */
export function tangleLayout(nodes: Node[], seed: number): Record<string, Pos> {
  const r = rng(seed);
  const pos: Record<string, Pos> = {};
  nodes.forEach((n) => {
    pos[n.id] = { x: Math.round(70 + r() * (W - 200)), y: Math.round(40 + r() * (H - 80)) };
  });
  return pos;
}

export const round = (n: number) => Math.round(n * 10) / 10;
