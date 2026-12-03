"use client";
import { useEffect, useRef } from "react";
import { H, W, type Node, type Pos } from "./network";
import s from "./Case.module.css";

// Draws a network as SVG and animates nodes smoothly to new positions.
// `target` is where each node should be; the component eases toward it.

type Props = {
  nodes: Node[];
  target: Record<string, Pos>;
  initial?: Record<string, Pos>;
  track?: string; // a node to highlight ("find me")
  labels?: "all" | "switches";
  ariaLabel: string;
};

export default function NetworkCanvas({ nodes, target, initial, track, labels = "all", ariaLabel }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const cur = useRef<Record<string, Pos>>({});
  const goal = useRef(target);

  useEffect(() => { goal.current = target; }, [target]);

  useEffect(() => {
    const root = svg.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      let moving = false;
      for (const n of nodes) {
        const g = goal.current[n.id];
        if (!g) continue;
        const c = cur.current[n.id] ?? { ...((initial && initial[n.id]) || g) };
        const k = reduce ? 1 : 0.085;
        c.x += (g.x - c.x) * k; c.y += (g.y - c.y) * k;
        if (Math.abs(g.x - c.x) + Math.abs(g.y - c.y) > 0.3) moving = true; else { c.x = g.x; c.y = g.y; }
        cur.current[n.id] = c;
      }
      for (const n of nodes) {
        const c = cur.current[n.id];
        if (!c) continue;
        const el = root.querySelector<SVGGElement>(`[data-n="${CSS.escape(n.id)}"]`);
        if (el) el.setAttribute("transform", `translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})`);
        if (n.parent) {
          const p = cur.current[n.parent];
          const ln = root.querySelector<SVGPathElement>(`[data-e="${CSS.escape(n.id)}"]`);
          if (ln && p) {
            const mx = (p.x + c.x) / 2;
            ln.setAttribute("d", `M ${p.x.toFixed(1)} ${p.y.toFixed(1)} C ${mx.toFixed(1)} ${p.y.toFixed(1)} ${mx.toFixed(1)} ${c.y.toFixed(1)} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`);
          }
        }
      }
      if (!moving) { cancelAnimationFrame(raf); raf = 0; }
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    kick();
    const id = window.setInterval(kick, 120); // restart when the target changes
    return () => { cancelAnimationFrame(raf); window.clearInterval(id); };
  }, [nodes, initial]);

  const start = initial ?? target;
  return (
    <svg ref={svg} className={s.net} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={ariaLabel}>
      {nodes.filter((n) => n.parent).map((n) => {
        const a = start[n.parent!], b = start[n.id];
        return <path key={`e-${n.id}`} data-e={n.id} className={s.edge}
          d={a && b ? `M ${a.x} ${a.y} L ${b.x} ${b.y}` : ""} />;
      })}
      {nodes.map((n) => {
        const p = start[n.id];
        const showLabel = labels === "all" || n.kind !== "dev" || n.id === track;
        return (
          <g key={n.id} data-n={n.id} transform={p ? `translate(${p.x} ${p.y})` : undefined}
            className={`${s.node} ${s[n.kind]} ${n.id === track ? s.tracked : ""}`}>
            {n.id === track && <circle r={20} className={s.ring} />}
            <circle r={n.kind === "mdf" ? 16 : n.kind === "idf" ? 12 : 8} />
            {showLabel && <text x={n.kind === "dev" ? 16 : 0} y={n.kind === "dev" ? 6 : -22} textAnchor={n.kind === "dev" ? "start" : "middle"}>{n.label}</text>}
          </g>
        );
      })}
    </svg>
  );
}
