import c from "./Covers.module.css";

// Hand-made covers for the clothesline cards. Drawn in code so they stay sharp and can move.
// Not screenshots: each one shows what the project is about at a glance.

/* ── 01 · Networks: an office at night. An access point fails, the alert comes up, it's fixed. ── */
const APS: [number, number, boolean][] = [
  // x, y, the one that fails
  [112, 118, false], [176, 118, false], [240, 118, false],
  [112, 202, false], [176, 202, true], [240, 202, false],
  [112, 286, false], [176, 286, false], [240, 286, false],
];
export function NetworkCover() {
  return (
    <svg className={c.svg} viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1736" /><stop offset="1" stopColor="#173068" /></linearGradient>
        <radialGradient id="nap"><stop offset="0" stopColor="#34D399" stopOpacity="0.5" /><stop offset="1" stopColor="#34D399" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="400" height="400" fill="url(#nsky)" />
      {[[30, 40], [70, 22], [330, 30], [364, 64], [300, 14], [20, 96]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.4" fill="#C7D2FE" className={i % 2 ? c.blink : ""} />)}
      {/* building, cut open */}
      <rect x="72" y="72" width="240" height="270" rx="4" fill="#0F2148" stroke="#3B5BA8" strokeWidth="2" />
      {[156, 240].map((y) => <path key={y} d={`M72 ${y}H312`} stroke="#3B5BA8" strokeWidth="2" />)}
      <g fill="#1B3470">{[0, 1, 2].map((f) => [0, 1, 2, 3].map((k) => <rect key={`${f}${k}`} x={88 + k * 50} y={140 + f * 84} width="34" height="10" rx="2" />))}</g>
      <g className={c.svgT} fill="#7B93D1"><text x="80" y="88">FLOOR 3</text><text x="80" y="172">FLOOR 2</text><text x="80" y="256">FLOOR 1</text></g>
      {/* riser + rack */}
      <path d="M292 118V320" stroke="#4F74C9" strokeWidth="3" />
      {APS.map(([x, y], i) => <path key={i} d={`M${x} ${y}H292`} stroke="#2C4C94" strokeWidth="1.6" />)}
      {APS.map(([x, y], i) => <path key={`f${i}`} d={`M292 ${y}H${x}`} className={c.flowThin} style={{ animationDelay: `${i * -0.3}s` }} />)}
      <rect x="278" y="300" width="28" height="36" rx="3" fill="#0B1736" stroke="#93C5FD" strokeWidth="1.8" />
      {[308, 316, 324].map((y) => <rect key={y} x="283" y={y} width="18" height="4" rx="1" fill="#34D399" className={c.blink} />)}
      {/* the fix travels from the rack to the broken access point */}
      <circle r="5" fill="#A7F3D0" className={c.fix} />
      {APS.map(([x, y, bad], i) => (
        <g key={`a${i}`}>
          {!bad && <circle cx={x} cy={y} r="16" fill="url(#nap)" className={c.breath} style={{ animationDelay: `${i * -0.6}s` }} />}
          {bad && <circle cx={x} cy={y} r="8" className={c.badPing} />}
          <circle cx={x} cy={y} r="8" stroke="#0B1736" strokeWidth="2" className={bad ? c.apBad : c.apOk} />
          <path d={`M${x - 5} ${y - 12}q5 -5 10 0`} stroke="#93C5FD" strokeWidth="1.6" fill="none" opacity="0.7" />
        </g>
      ))}
      {/* alerts */}
      <g className={c.nAlert}>
        <rect x="150" y="18" width="232" height="44" rx="14" fill="rgba(248,113,113,0.18)" stroke="rgba(248,113,113,0.6)" />
        <circle cx="172" cy="40" r="6" fill="#F87171" />
        <text x="186" y="37" className={c.nAT}>AP-204 offline</text>
        <text x="186" y="52" className={c.nAS}>Floor 2 · Room 204</text>
      </g>
      <g className={c.nOk}>
        <rect x="150" y="18" width="232" height="44" rx="14" fill="rgba(52,211,153,0.18)" stroke="rgba(52,211,153,0.6)" />
        <circle cx="172" cy="40" r="6" fill="#34D399" />
        <text x="186" y="37" className={c.nAT}>AP-204 back online</text>
        <text x="186" y="52" className={c.nAS}>Fixed from the map · 2 min</text>
      </g>
      <path d="M0 342H400" stroke="#3B5BA8" strokeWidth="2" />
      <rect y="342" width="400" height="58" fill="#0A1430" />
    </svg>
  );
}

/* ── 02 · AI + IoT: a smart pole at dusk spots someone, the pole responds ── */
export function IotCover() {
  return (
    <svg className={c.svg} viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B1F4B" /><stop offset="0.55" stopColor="#5B3A78" /><stop offset="1" stopColor="#E9896A" /></linearGradient>
        <radialGradient id="lamp"><stop offset="0" stopColor="#FFE7A8" stopOpacity="0.9" /><stop offset="1" stopColor="#FFE7A8" stopOpacity="0" /></radialGradient>
        <linearGradient id="cone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7DD3FC" stopOpacity="0.55" /><stop offset="1" stopColor="#7DD3FC" stopOpacity="0" /></linearGradient>
        <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2340" /><stop offset="1" stopColor="#120F22" /></linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#sky)" />
      {/* city */}
      <g fill="#2B2350" opacity="0.9">
        <path d="M0 268h34v-60h26v40h22v-86h30v106h18v-50h28v50h20v-72h34v72h18v-34h26v34h30v-58h24v58h36v-44h24v44h30v132H0z" />
      </g>
      <g fill="#FFD98A" opacity="0.55">
        {[[44, 224], [96, 186], [100, 206], [158, 230], [210, 210], [214, 232], [276, 236], [320, 226], [370, 240]].map(([x, y], i) => <rect key={i} x={x} y={y} width="5" height="7" className={i % 3 === 0 ? c.win : ""} />)}
      </g>
      <rect y="300" width="400" height="100" fill="url(#road)" />
      <path d="M0 340h400" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="3" strokeDasharray="22 18" className={c.road} />

      {/* light pool + pole */}
      <ellipse cx="128" cy="316" rx="110" ry="22" fill="#FFE7A8" className={c.pool} />
      <circle cx="152" cy="86" r="70" fill="url(#lamp)" className={c.lampGlow} />
      <rect x="116" y="74" width="10" height="244" rx="3" fill="#15122A" />
      <path d="M121 82 Q 121 70 150 72 L 170 76" fill="none" stroke="#15122A" strokeWidth="7" strokeLinecap="round" />
      <rect x="146" y="76" width="34" height="9" rx="4" fill="#FFF4D0" className={c.lampHead} />
      {/* camera + scanning cone */}
      <g className={c.scan} style={{ transformOrigin: "128px 150px" }}>
        <path d="M128 150 L 330 236 L 300 300 Z" fill="url(#cone)" />
      </g>
      <rect x="120" y="142" width="20" height="14" rx="4" fill="#0E0C1E" stroke="#7DD3FC" strokeWidth="1.5" />
      <circle cx="134" cy="149" r="3" fill="#7DD3FC" className={c.blink} />
      {/* speaker + sign */}
      <rect x="101" y="190" width="15" height="22" rx="3" fill="#15122A" />
      <rect x="126" y="200" width="34" height="22" rx="3" fill="#15122A" stroke="#F87171" strokeWidth="1.2" className={c.sign} />

      {/* person, spotted */}
      <g transform="translate(276 252)">
        <circle cx="0" cy="-8" r="7" fill="#0E0C1E" />
        <path d="M-9 30 Q -10 4 0 2 Q 10 4 9 30 Z" fill="#0E0C1E" />
        <path d="M-5 30 l-3 18 M5 30 l3 18" stroke="#0E0C1E" strokeWidth="5" strokeLinecap="round" />
        <rect x="-22" y="-24" width="44" height="78" rx="3" fill="none" stroke="#F87171" strokeWidth="2" className={c.box} />
        <path d="M-22 -24 h10 M-22 -24 v10 M22 -24 h-10 M22 -24 v10 M-22 54 h10 M-22 54 v-10 M22 54 h-10 M22 54 v-10" stroke="#FFFFFF" strokeWidth="2.5" className={c.box} />
      </g>

      {/* alert, as the control room sees it */}
      <g className={c.alert} transform="translate(214 30)">
        <rect width="170" height="64" rx="16" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.4)" />
        <circle cx="22" cy="23" r="7" fill="#F87171" />
        <text x="22" y="26.5" textAnchor="middle" className={c.alertBang}>!</text>
        <text x="38" y="27" className={c.alertT}>Help needed</text>
        <text x="16" y="49" className={c.alertS}>Pole 07 · light on · speaking</text>
      </g>
    </svg>
  );
}

/* ── 03 · Glass: a flat screen; one sweep turns the bars to glass, cards stay solid, the list slides under ── */
export function GlassArtCover() {
  return (
    <div className={c.gScene} aria-hidden="true">
      <i className={c.b1} /><i className={c.b2} /><i className={c.b3} />
      <div className={c.gPhone}>
        <div className={c.gScreen}>
          <div className={c.gWall} />
          <div className={c.gList}>
            <div className={c.gCardG}><span>Online</span><b>118</b></div>
            <div className={c.gCardR}><span>Alarms</span><b>113</b></div>
            {[0, 1, 2, 3].map((i) => <div key={i} className={c.gRow}><i /><span /></div>)}
          </div>
          <div className={c.gTop}><i /><span>Acme MSP</span></div>
          <div className={c.gTabs}><i className={c.gTabOn} /><i /><i /><i /></div>
          <i className={c.gSweep} />
        </div>
      </div>
      <span className={c.gTag}>1 click</span>
    </div>
  );
}

/* ── 04 · Digital wellness: booking a treatment in a chat ── */
export function WellnessCover() {
  return (
    <div className={c.wScene} aria-hidden="true">
      <div className={c.wPhone}>
        <div className={c.wHead}><i /><div><b>Wellness Clinic</b><span>usually replies instantly</span></div></div>
        <div className={c.wChat}>
          <p className={`${c.wIn} ${c.w1}`}>Hi! What would you like to book?</p>
          <div className={`${c.wChips} ${c.w2}`}><span className={c.wPick}>IV therapy</span><span>At home</span></div>
          <p className={`${c.wOut} ${c.w3}`}>IV therapy</p>
          <p className={`${c.wIn} ${c.w4}`}>Pick a time</p>
          <div className={`${c.wChips} ${c.w5}`}><span className={c.wPick}>Today 4 pm</span><span>Tue 11 am</span></div>
          <div className={`${c.wDone} ${c.w6}`}><b>✓ Booked</b><span>IV therapy · Today, 4:00 pm</span></div>
        </div>
      </div>
    </div>
  );
}

/* ── 05 · Hiring: one candidate moves through the pipeline ── */
export function AtsCover() {
  const cols = ["Applied", "Screen", "Interview", "Offer"];
  return (
    <div className={c.aScene} aria-hidden="true">
      <div className={c.aBoard}>
        {cols.map((k, i) => (
          <div key={k} className={c.aCol}>
            <p>{k}</p>
            {Array.from({ length: [4, 3, 2, 1][i] }, (_, j) => <div key={j} className={c.aCard}><i /><span /></div>)}
          </div>
        ))}
        <div className={c.aMover}><i>PS</i><div><b>Priya S.</b><span>Product designer</span></div></div>
      </div>
      <span className={c.aHired}>✓ Hired</span>
    </div>
  );
}
