"use client";
import { useEffect, useRef, useState } from "react";
import HScroll from "./HScroll";
import { scenarios, type Scenario } from "@/content/case-control-tower";
import s from "./Case.module.css";
import t from "./Tower.module.css";

// How it works, by example. Pick a moment and watch it travel:
// device on the pole → network → AI computer on site → back to the pole + to the control room.

const INK = "#0A0A0A", MUTE = "#8A8A8A", BLUE = "#2563EB", RED = "#DC2626", AMBER = "#F59E0B", TEAL = "#0D9488", PURPLE = "#7C3AED";

/** split a sign message into two short lines */
function twoLines(m: string) {
  if (m.length <= 14) return [m];
  const mid = m.length / 2;
  let best = -1;
  for (let i = 0; i < m.length; i++) if (m[i] === " " && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
  return best < 0 ? [m] : [m.slice(0, best), m.slice(best + 1)];
}

function Street({ sc }: { sc: Scenario }) {
  const on = (a: string) => sc.acts.includes(a as never);
  const cam = sc.sensor === "camera", sos = sc.sensor === "sos";
  return (
    <g>
      <text x={40} y={44} className={s.dLabel} fill={MUTE} style={{ fill: MUTE }}>On the street</text>
      <path d="M 30 420 H 330" stroke="#D4D4D4" strokeWidth={2} />
      <path d="M 150 418 V 82" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M 150 84 C 150 70 166 66 188 66 H 204" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M 196 66 h 26 l -4 10 h -18 z" fill="#FFFFFF" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      {on("light") && (
        <g className={t.act} style={{ animationDelay: "1.9s" }}>
          <path d="M 209 82 L 176 160 L 244 160 Z" fill="rgba(245,158,11,0.16)" />
          <path d="M 209 82 l -14 32 M 209 82 v 36 M 209 82 l 14 32" stroke={AMBER} strokeWidth={2} strokeLinecap="round" />
        </g>
      )}
      {/* camera */}
      <path d="M 156 128 h 14 M 170 121 h 32 v 15 h -32 z" fill="#FFFFFF" stroke={cam ? BLUE : INK} strokeWidth={2.4} strokeLinejoin="round" />
      {cam && <path d="M 202 124 L 300 96 L 300 172 L 202 132 Z" fill="rgba(37,99,235,0.08)" stroke={BLUE} strokeWidth={1.3} strokeDasharray="4 4" className={t.sense} />}
      {cam && <circle cx={186} cy={128} r={22} fill="none" stroke={BLUE} strokeWidth={2} className={t.ring} />}
      {/* speaker */}
      <path d="M 158 186 h 6 l 14 -10 v 20 l -14 -10" fill="#FFFFFF" stroke={on("speaker") ? PURPLE : INK} strokeWidth={2.4} strokeLinejoin="round" />
      {on("speaker") && <path d="M 186 180 a 8 8 0 0 1 0 12 M 193 174 a 16 16 0 0 1 0 24 M 200 168 a 24 24 0 0 1 0 36" stroke={PURPLE} strokeWidth={2} fill="none" strokeLinecap="round" className={`${t.act} ${t.wave}`} style={{ animationDelay: "1.9s" }} />}
      {/* display board */}
      <rect x={158} y={226} width={118} height={44} rx={3} fill={on("display") ? "#0F172A" : "#FFFFFF"} stroke={INK} strokeWidth={2.4} />
      {on("display") && sc.say && twoLines(sc.say).map((l, i, a) => (
        <text key={l} x={217} y={252 + (i - (a.length - 1) / 2) * 13} textAnchor="middle" fill="#5EEAD4" className={t.act} style={{ font: "500 10px var(--f-mono)", animationDelay: "1.9s" }}>{l}</text>
      ))}
      {/* SOS */}
      <rect x={158} y={306} width={22} height={28} rx={3} fill="#FFFFFF" stroke={sos ? BLUE : INK} strokeWidth={2.4} />
      <circle cx={169} cy={320} r={5.5} fill={RED} />
      {sos && <circle cx={169} cy={320} r={22} fill="none" stroke={BLUE} strokeWidth={2} className={t.ring} />}
      {/* labels */}
      {[["Light", 70], ["Camera", 128], ["Speaker", 186], ["Display", 248], ["SOS", 320], ["Switch", 392]].map(([k, y]) => (
        <text key={k} x={136} y={(y as number) + 5} textAnchor="end" className={t.scLabel}>{k}</text>
      ))}
      <rect x={156} y={378} width={28} height={28} rx={3} fill="#FFFFFF" stroke={INK} strokeWidth={2.4} />
      {[0, 1, 2].map((i) => <rect key={i} x={161 + i * 7} y={390} width={4} height={4} fill={INK} />)}
    </g>
  );
}

function Factory({ sc }: { sc: Scenario }) {
  const on = (a: string) => sc.acts.includes(a as never);
  return (
    <g>
      <text x={40} y={44} className={s.dLabel} fill={MUTE} style={{ fill: MUTE }}>On a factory floor</text>
      <path d="M 30 110 L 30 80 L 100 56 L 100 80 L 170 56 L 170 80 L 240 56 L 240 80 L 310 56 L 310 110" fill="none" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M 30 110 H 330 M 30 420 H 330" stroke="#D4D4D4" strokeWidth={2} />
      {/* ceiling camera */}
      <path d="M 120 110 v 12 M 106 122 h 30 v 15 h -30 z" fill="#FFFFFF" stroke={BLUE} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M 116 137 L 90 330 L 230 330 Z" fill="rgba(37,99,235,0.07)" stroke={BLUE} strokeWidth={1.3} strokeDasharray="4 4" className={t.sense} />
      <circle cx={121} cy={130} r={22} fill="none" stroke={BLUE} strokeWidth={2} className={t.ring} />
      {/* speaker */}
      <path d="M 250 110 v 10 M 244 128 h 6 l 14 -10 v 20 l -14 -10" fill="#FFFFFF" stroke={on("speaker") ? PURPLE : INK} strokeWidth={2.4} strokeLinejoin="round" />
      {on("speaker") && <path d="M 272 122 a 8 8 0 0 1 0 12 M 279 116 a 16 16 0 0 1 0 24" stroke={PURPLE} strokeWidth={2} fill="none" strokeLinecap="round" className={`${t.act} ${t.wave}`} style={{ animationDelay: "1.9s" }} />}
      {/* machine + worker without helmet */}
      <rect x={210} y={330} width={90} height={88} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={2.2} />
      <circle cx={255} cy={360} r={14} fill="none" stroke={INK} strokeWidth={2} />
      <g stroke={INK} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" fill="#FFFFFF">
        <circle cx={150} cy={333} r={11} stroke={RED} strokeDasharray="3 3" />
        <path d="M 134 372 C 134 346 166 346 166 372" />
        <path d="M 142 372 l -2 44 M 158 372 l 2 44" fill="none" />
      </g>
      <text x={150} y={312} textAnchor="middle" className={t.scLabel} style={{ fill: RED }}>no helmet</text>
      <rect x={40} y={378} width={28} height={28} rx={3} fill="#FFFFFF" stroke={INK} strokeWidth={2.4} />
      {[0, 1, 2].map((i) => <rect key={i} x={45 + i * 7} y={390} width={4} height={4} fill={INK} />)}
    </g>
  );
}

function Diagram({ sc }: { sc: Scenario }) {
  const call = sc.acts.includes("call");
  const fromX = sc.where === "pole" ? 184 : 68;
  const back = sc.where === "pole" ? "M 560 314 C 470 250 380 200 214 190" : "M 560 314 C 470 220 380 150 284 128";
  return (
    <svg viewBox="0 0 1100 450" className={s.dSvg} role="img" aria-label={`${sc.tab}: ${sc.steps.map((st) => `${st.k}: ${st.d}`).join(" ")}`}>
      {sc.where === "pole" ? <Street sc={sc} /> : <Factory sc={sc} />}

      {/* device → switch → edge box */}
      <path d={`M ${fromX} 392 H 400`} stroke="#E4E4E4" strokeWidth={3} />
      <path d={`M ${fromX} 392 H 400`} stroke={BLUE} strokeWidth={3} className={t.flow} style={{ animationDelay: "0.3s" }} />
      <rect x={400} y={376} width={64} height={32} rx={4} fill="#FFFFFF" stroke={INK} strokeWidth={2.2} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={410 + i * 10} y={390} width={5} height={5} fill={INK} />)}
      <text x={432} y={432} textAnchor="middle" className={t.scLabel}>Network</text>
      <path d="M 464 392 H 560" stroke="#E4E4E4" strokeWidth={3} />
      <path d="M 464 392 H 560" stroke={BLUE} strokeWidth={3} className={t.flow} style={{ animationDelay: "0.6s" }} />

      {/* edge box: the brain */}
      <rect x={560} y={290} width={230} height={140} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={2.6} />
      <text x={580} y={322} className={t.scHead}>AI computer</text>
      <text x={580} y={342} className={t.scLabel}>on site, next to the poles</text>
      <g className={t.act} style={{ animationDelay: "0.9s" }}>
        <rect x={580} y={356} width={190} height={30} rx={4} fill={INK} />
        <text x={592} y={376} fill="#FFFFFF" style={{ font: "500 15px var(--f-sans)" }}>{sc.algo}</text>
        <text x={580} y={414} className={t.scVerdict}>→ {sc.verdict}</text>
      </g>

      {/* edge box → back to the pole */}
      <path d={back} fill="none" stroke="#E4E4E4" strokeWidth={2.4} strokeDasharray="6 6" />
      <path d={back} fill="none" stroke={PURPLE} strokeWidth={2.4} className={t.flow} style={{ animationDelay: "1.4s" }} />
      <text x={sc.where === "pole" ? 440 : 330} y={sc.where === "pole" ? 268 : 240} textAnchor="middle" className={`${t.scLabel} ${t.act}`} style={{ animationDelay: "1.5s", fill: PURPLE }}>tells the {sc.where === "pole" ? "pole" : "floor"} what to do</text>

      {/* edge box → control room */}
      <path d="M 790 340 C 850 340 830 236 880 236" fill="none" stroke="#E4E4E4" strokeWidth={3} />
      <path d="M 790 340 C 850 340 830 236 880 236" fill="none" stroke={RED} strokeWidth={3} className={t.flow} style={{ animationDelay: "1.4s" }} />
      <text x={985} y={64} textAnchor="middle" className={s.dLabel}>Control room</text>
      <rect x={880} y={80} width={210} height={160} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={2.6} />
      <path d="M 985 240 v 18 M 955 262 h 60" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      {[[910, 200], [944, 214], [1060, 206], [1030, 222]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#16A34A" />)}
      <g className={t.act} style={{ animationDelay: "1.8s" }}>
        <rect x={896} y={96} width={178} height={52} rx={5} fill="#FDECEC" />
        <text x={908} y={117} fill={RED} style={{ font: "600 13px var(--f-sans)" }}>{sc.level} · {sc.algo}</text>
        <text x={908} y={137} fill="#7F1D1D" style={{ font: "400 12px var(--f-sans)" }}>{sc.where === "pole" ? "POLE-01 · Zone A" : "Line 3 · Floor B"}</text>
        <circle cx={985} cy={196} r={9} fill="none" stroke={RED} strokeWidth={2.4} className={t.ping} />
        <circle cx={985} cy={196} r={5} fill={RED} />
      </g>
      {call && (
        <g className={t.act} style={{ animationDelay: "2.1s" }}>
          <path d="M 905 312 c 0 -8 6 -12 10 -12 l 5 10 l -5 4 c 2 6 6 10 12 12 l 4 -5 l 10 5 c 0 4 -4 10 -12 10 c -12 0 -24 -12 -24 -24 z" fill={TEAL} />
          <text x={948} y={312} className={t.scLabel} style={{ fill: INK }}>{sc.where === "pole" ? "Call: control room" : "Alert: supervisor"}</text>
          <text x={948} y={330} className={t.scLabel}>{sc.id === "sos" ? "the button rings it" : sc.where === "pole" ? "then the security desk" : "on the floor's phone"}</text>
        </g>
      )}
    </svg>
  );
}

export default function ScenarioPlayer() {
  const [id, setId] = useState(scenarios[0].id);
  const [seen, setSeen] = useState(false);
  const fig = useRef<HTMLElement>(null);
  const sc = scenarios.find((x) => x.id === id)!;
  // play the first story only once the diagram is actually on screen
  useEffect(() => {
    const el = fig.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure ref={fig} className={`${s.diagram} ${t.player} ${seen ? "" : t.paused}`}>
      <div className={t.tabs} role="group" aria-label="Pick a moment">
        {scenarios.map((x) => (
          <button key={x.id} type="button" aria-pressed={x.id === id} className={`${x.id === id ? t.tabOn : ""} ${x.other ? t.tabOther : ""}`} onClick={() => setId(x.id)}>{x.tab}</button>
        ))}
      </div>
      <div className={`${s.wide} ${t.stage}`}>
        <HScroll>
          <div key={id}><Diagram sc={sc} /></div>
        </HScroll>
      </div>
      {sc.other && <p className={t.otherNote}>Not live today. Another use the same platform supports.</p>}
      <ol className={t.steps} key={`s-${id}`}>
        {sc.steps.map((st, i) => (
          <li key={st.k} style={{ animationDelay: `${0.2 + i * 0.5}s` }}><i>{String(i + 1).padStart(2, "0")}</i><b>{st.k}</b><span>{st.d}</span></li>
        ))}
      </ol>
    </figure>
  );
}
