"use client";
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import p from "./GlassScreens.module.css";

// Real screens of the app, rebuilt in code at iPhone size (390 × 844) so they stay sharp.
// Data and labels come from the team's Figma file. Brand name replaced with "Acme MSP".
// Glass treatments marked "mine" are my redesign for this case study.

export type HomeMode = "flat" | "everywhere" | "right";

/** iPhone frame that scales a 390 × 844 screen to whatever width it gets. */
export function Phone({ children, label }: { children: ReactNode; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.7);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setS(el.clientWidth / 390);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className={p.phone} role="img" aria-label={label}>
      <div ref={box} className={p.glassBox} style={{ height: 844 * s }}>
        <div className={p.screen} style={{ transform: `scale(${s})` }}>{children}</div>
      </div>
    </div>
  );
}

const Status = ({ light }: { light?: boolean }) => (
  <div className={`${p.status} ${light ? p.statusLight : ""}`}>
    <span>9:41</span>
    <span className={p.statusIcons}><i /><i /><b /></span>
  </div>
);
const HomeBar = ({ light }: { light?: boolean }) => <div className={`${p.homeBar} ${light ? p.homeBarLight : ""}`} />;

// small line icons
const I = {
  tree: "M4 4h6v6H4zM14 14h6v6h-6zM7 10v7h7",
  org: "M12 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  wifi: "M3 9a14 14 0 0 1 18 0M6 12.5a9 9 0 0 1 12 0M9 16a4 4 0 0 1 6 0M12 19.5h.01",
  home: "M3 11l9-7 9 7v9h-6v-6H9v6H3z",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
  back: "M15 5l-7 7 7 7",
  x: "M6 6l12 12M18 6L6 18",
  plus: "M12 5v14M5 12h14",
  check: "M5 13l4 4L19 7",
};
const Ico = ({ d, c = "currentColor", s = 18 }: { d: string; c?: string; s?: number }) => (
  <svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

const STATS = [
  { k: "Organizations", n: 102, icon: I.org, rows: [["Live 71", "g"], ["Opportunity 29", "b"], ["Onboarding 2", "o"], ["Disabled 0", "m"]] },
  { k: "Venues", n: 1450, icon: I.pin, rows: [["Live 750", "g"], ["Design 150", "b"], ["Deployment 320", "o"], ["Disabled 230", "m"]] },
  { k: "Infrastructure", n: 4000, icon: I.wifi, rows: [["Online 2800", "g"], ["Offline 200", "r"], ["Pending 990", "o"], ["Disabled 10", "m"]] },
];

/** The home screen, three ways. */
export function HomeScreen({ mode }: { mode: HomeMode }) {
  const right = mode === "right";
  return (
    <div className={`${p.home} ${p[`m_${mode}`]}`}>
      {right && <div className={p.mesh} aria-hidden="true"><i /><i /><i /></div>}
      <div className={p.homeScroll}>
        <div className={p.homeHeadSpace} />
        <p className={p.label}>Stats</p>
        <div className={`${p.card} ${p.stats}`}>
          {STATS.map((st) => (
            <div key={st.k} className={p.statGroup}>
              <p className={p.statHead}><Ico d={st.icon} c="#3B6FE0" /> <span>{st.k}</span><b>{st.n}</b></p>
              <div className={p.statRows}>
                {st.rows.map(([t, c]) => (<span key={t} className={p[`c_${c}`]}>{t}</span>))}
              </div>
            </div>
          ))}
        </div>
        <p className={p.label}>Operations</p>
        <div className={p.ops}>
          <div className={`${p.op} ${p.opG}`}><span><Ico d={I.wifi} s={16} /> Online</span><b>118</b><small>of 128 devices</small><em>↗ 6.5%</em></div>
          <div className={`${p.op} ${p.opR}`}><span><Ico d={I.pin} s={16} /> Active alarms</span><b>113</b><small>of 200 total</small><em>↘ 7.3%</em></div>
        </div>
        <p className={p.label}>Alarms</p>
        <div className={`${p.card} ${p.alarms}`}>
          {[["12", "Critical", "#DC2626"], ["8", "Major", "#EA8A0C"], ["21", "Minor", "#EAB308"]].map(([n, k, c]) => (
            <div key={k}><b>{n}</b><span><i style={{ background: c }} />{k}</span></div>
          ))}
        </div>
        <div style={{ height: right ? 120 : 40 }} />
      </div>

      {right && <div className={p.edge} aria-hidden="true" />}
      {/* top bar */}
      <div className={p.homeHead}>
        <Status />
        <div className={p.homeTitle}>
          <span className={p.treeBtn}><Ico d={I.tree} c="#3B6FE0" s={18} /></span>
          <b>Acme MSP</b>
          <span className={p.avatar}>JS</span>
        </div>
      </div>

      {right ? (
        <nav className={p.tabbar} aria-hidden="true">
          {[[I.home, "Home"], [I.bell, "Alarms"], [I.pin, "Venues"], [I.user, "Profile"]].map(([d, k], i) => (
            <span key={k} className={i === 0 ? p.tabOn : ""}><Ico d={d} s={20} />{k}</span>
          ))}
        </nav>
      ) : <HomeBar />}
      {right && <HomeBar />}
    </div>
  );
}

const RM = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => { const m = window.matchMedia(RM); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };

/** Plays only while on screen. With reduced motion it never plays, and screens show their final state. */
function usePlay() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const still = useSyncExternalStore(subscribeRM, () => window.matchMedia(RM).matches, () => false);
  useEffect(() => {
    if (still) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [still]);
  return { ref, on, still };
}
function useStep(n: number, ms: number, on: boolean, still: boolean, last = n - 1) {
  const [s, setS] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setS((x) => (x + 1) % n), ms);
    return () => clearInterval(id);
  }, [on, n, ms]);
  return still ? last : s;
}

/** Venue overview: the plan fills the screen; tabs and tasks float and update as devices come online. */
export function VenueScreen() {
  const { ref, on, still } = usePlay();
  const st = useStep(4, 2300, on, still, 2);
  const tab = [0, 1, 1, 2][st];
  const live = st >= 2;
  const devices: [number, number, string][] = [[96, 300, "#16A34A"], [212, 268, "#16A34A"], [282, 352, "#3B6FE0"], [150, 410, "#16A34A"], [250, 470, live ? "#16A34A" : "#EAB308"], [108, 520, "#3B6FE0"], [300, 560, "#16A34A"], [190, 590, "#DC2626"]];
  return (
    <div ref={ref} className={`${p.venue} ${st === 3 ? p.vLayouts : ""} ${tab === 1 ? p.vInfra : ""}`}>
      <svg className={`${p.plan} ${p.planZoom}`} viewBox="0 0 390 844" aria-hidden="true">
        <defs><pattern id="vg" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#DCE3EE" strokeWidth="1" /></pattern></defs>
        <rect width="390" height="844" fill="#F3F6FB" />
        <rect width="390" height="844" fill="url(#vg)" />
        <path d="M40 230H350V650H40Z" fill="#FFFFFF" stroke="#25324A" strokeWidth="3" />
        <path d="M40 380H170M210 380H350M180 230V340M180 380V500M40 500H120M160 500H350M260 500V650M120 560V650" fill="none" stroke="#25324A" strokeWidth="2.2" />
        <g fill="#8A97AD" style={{ font: "500 10px var(--f-sans)" }}>
          <text x="54" y="252">LOBBY</text><text x="196" y="252">CAFÉ</text><text x="54" y="400">OFFICE 1</text><text x="196" y="400">CONFERENCE</text><text x="54" y="520">STORE</text><text x="276" y="520">IT ROOM</text><text x="136" y="580">CORRIDOR</text>
        </g>
        {devices.map(([x, y, c], i) => (
          <g key={i} className={p.dev} style={{ transformOrigin: `${x}px ${y}px` }}>
            {i === 4 && live && !still && <circle key={st} cx={x} cy={y} r="10" className={p.ripple} />}
            <circle cx={x} cy={y} r="13" fill={c} opacity="0.16" className={p.devHalo} />
            <circle cx={x} cy={y} r="6.5" fill={c} stroke="#FFFFFF" strokeWidth="2.5" className={p.devDot} />
          </g>
        ))}
      </svg>

      <div className={p.vTop}>
        <Status />
        <div className={`${p.glassPill} ${p.vHead}`}>
          <span className={p.round}><Ico d={I.back} s={18} /></span>
          <div><b>Hotel Star, New York</b><small>Acme MSP / TekSecute HQ</small></div>
        </div>
        <div className={`${p.glassPill} ${p.seg3}`}>
          <i className={p.segThumb} style={{ transform: `translateX(${tab * 100}%)` }} />
          {["Overview", "Infrastructure", "Layouts"].map((k, i) => (<span key={k} className={tab === i ? p.segTxtOn : ""}>{k}</span>))}
        </div>
      </div>

      <div className={`${p.sheet} ${p.vSheet} ${on || still ? p.sheetIn : ""}`}>
        <i className={p.grab} />
        <p className={p.sheetK}><b>Remaining tasks</b><span><Num v={live ? 12 : 11} /> / 20</span></p>
        <div className={p.bar}><i style={{ width: live ? "60%" : "55%" }} /></div>
        <div className={p.legend}>
          <span><i style={{ background: "#16A34A" }} />Online <Num v={live ? 24 : 23} /></span>
          <span><i style={{ background: "#3B6FE0" }} />Installed 2</span>
          <span><i style={{ background: "#EAB308" }} />Planned <Num v={live ? 2 : 3} /></span>
          <span><i style={{ background: "#DC2626" }} />Offline 1</span>
        </div>
        <button type="button" tabIndex={-1} className={p.solidBtn}><Ico d={I.plus} s={18} /> Add infrastructure</button>
      </div>
      <HomeBar />
    </div>
  );
}

/** A number that flips when it changes. */
function Num({ v }: { v: number }) {
  return <b key={v} className={p.num}>{v}</b>;
}

const ADDRESS = "2 Wyckoff Ave, Brooklyn, NY 11237";

/** Add venue: start from the map. Type an address, the map moves, the pin drops, the form rises. */
export function MapScreen() {
  const { ref, on, still } = usePlay();
  const st = useStep(6, 1500, on, still, 4);
  // 0 empty · 1 typing · 2 map moves · 3 pin drops · 4 form rises · 5 hold
  return (
    <div ref={ref} className={`${p.map} ${st >= 2 ? p.mapMoved : ""}`}>
      <svg className={`${p.plan} ${p.mapLayer}`} viewBox="0 0 390 844" aria-hidden="true">
        <rect x="-200" y="-200" width="790" height="1244" fill="#EEF0EC" />
        <g fill="#D6EBC9"><path d="M-10 120l120-30 40 110-130 40z" /><path d="M250 470l140-20v150l-120 10z" /><path d="M40 600l90-10 20 90-100 20z" /><path d="M-160 700l120-20 30 100-140 20z" /></g>
        <path d="M-200 520C80 470 180 520 260 440S380 380 600 400" fill="none" stroke="#BFD6F0" strokeWidth="26" />
        <g stroke="#FFFFFF" strokeLinecap="round">
          {Array.from({ length: 16 }, (_, i) => <path key={`h${i}`} d={`M-200 ${-100 + i * 72}L600 ${-150 + i * 72}`} strokeWidth={i % 3 === 0 ? 9 : 5} />)}
          {Array.from({ length: 13 }, (_, i) => <path key={`v${i}`} d={`M${-150 + i * 56} -200L${-110 + i * 56} 1050`} strokeWidth={i % 3 === 1 ? 9 : 5} />)}
        </g>
        <path d="M-200 300C120 330 220 250 600 280" fill="none" stroke="#F5C451" strokeWidth="8" />
        <g fill="#9AA3AE" style={{ font: "500 10px var(--f-sans)" }}><text x="30" y="150">PROSPECT HEIGHTS</text><text x="250" y="210">BUSHWICK</text><text x="70" y="420">BROOKLYN</text><text x="230" y="640">CROWN HEIGHTS</text></g>
      </svg>
      {st >= 3 && (
        <svg className={p.pin} viewBox="-40 -50 80 80" aria-hidden="true">
          <circle r="28" fill="#2563EB" opacity="0.15" className={p.pinHalo} />
          <g className={still ? "" : p.pinDrop}><path d="M0 8s-14-12-14-22a14 14 0 0 1 28 0C14 -4 0 8 0 8z" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" /><circle cy="-14" r="5" fill="#FFFFFF" /></g>
        </svg>
      )}

      <div className={p.vTop}>
        <Status />
        <div className={`${p.glassPill} ${p.mapHead}`}>
          <b>Add venue</b>
          <span className={p.round}><Ico d={I.x} s={18} /></span>
        </div>
        <div className={`${p.glassPill} ${p.searchPill} ${st === 1 ? p.searchFocus : ""}`}>
          <Ico d={I.search} s={18} c="#4B5563" />
          {st === 0 ? <span className={p.ph}>Search an address</span>
            : <span className={st === 1 && !still ? p.typing : ""}>{ADDRESS}</span>}
        </div>
      </div>

      <div className={`${p.sheet} ${p.mapSheet} ${st >= 4 ? p.sheetIn : p.sheetOut}`}>
        <i className={p.grab} />
        <label className={p.field}><span>Organization</span><b>CyberTan ⌄</b></label>
        <label className={p.field}><span>Address</span><b>{ADDRESS}</b></label>
        <button type="button" tabIndex={-1} className={p.solidBtn}>Add site venue</button>
      </div>
      <HomeBar />
    </div>
  );
}

type Alarm = [string, string, string, string, string, string];
const CRIT: Alarm[] = [
  ["21840", "Switch 786", "InfoSecure Systems", "Hotel Star, New York", "Cloud has lost connection to the switch", "2 days"],
  ["21841", "Switch Pw 24P", "Cobblestone", "Sapphire Springs", "Cloud has lost connection to the switch", "3 days"],
  ["21843", "AP-3cc0", "Marble Lane", "Ruby Ridge", "High temperature reported by AP", "4 days"],
  ["21844", "AP-da0", "Slate Avenue", "Topaz Heights", "High temperature reported by AP", "4 days"],
  ["21845", "AP-Wallplate", "Slate Avenue", "Topaz Heights", "High temperature reported by AP", "5 days"],
  ["21846", "Switch Pw 27P", "Slate Avenue", "Topaz Heights", "Cloud has lost connection to the switch", "5 days"],
];
const NEW: Alarm = ["21847", "Switch 790", "Granite Pathway", "Emerald Valley", "Cloud has lost connection to the switch", "now"];
const MAJOR: Alarm[] = [
  ["21830", "AP-7f21", "Cobblestone", "Sapphire Springs", "Firmware update failed", "1 day"],
  ["21828", "Switch Pw 24P", "Marble Lane", "Ruby Ridge", "Port 12 is flapping", "2 days"],
  ["21825", "AP-da0", "Slate Avenue", "Topaz Heights", "Too many clients on one AP", "3 days"],
  ["21822", "AP-3cc0", "Granite Pathway", "Emerald Valley", "Weak signal reported", "3 days"],
  ["21819", "Switch 786", "InfoSecure Systems", "Hotel Star, New York", "Firmware update failed", "4 days"],
  ["21815", "AP-Wallplate", "Slate Avenue", "Topaz Heights", "Port 3 is flapping", "6 days"],
];

/** Alarms: a solid list where red stays red. New alarms slide in; only the filter floats. */
export function AlarmsScreen() {
  const { ref, on, still } = usePlay();
  const st = useStep(4, 2400, on, still, 1);
  // 0 critical · 1 a new critical alarm arrives · 2 filter → major · 3 back to critical
  const major = st === 2;
  const list = major ? MAJOR : st === 1 ? [NEW, ...CRIT] : CRIT;
  const counts = [st === 1 || st === 2 ? 13 : 12, 8, 21];
  return (
    <div ref={ref} className={p.alarmsScr}>
      <div className={p.mesh} aria-hidden="true"><i /><i /><i /></div>
      <div key={major ? "maj" : "crit"} className={`${p.alList} ${still ? "" : p.listIn}`}>
        <div style={{ height: 162 }} />
        {list.map(([id, dev, org, site, msg, ago]) => (
          <div key={id} className={`${p.alRow} ${id === NEW[0] && !still ? p.alNew : ""}`}>
            <p className={p.alTop}><span className={major ? p.alDotMaj : p.alDot}>!</span><b>Alarm {id}</b><em>{dev}</em></p>
            <p className={p.alMid}><span>{org}</span><span>{site}</span></p>
            <p className={p.alMsg}><span>{msg}</span><small>{ago}</small></p>
          </div>
        ))}
      </div>
      <div className={p.edge} aria-hidden="true" />
      <div className={p.vTop}>
        <Status />
        <div className={`${p.glassPill} ${p.mapHead}`}>
          <span className={p.round}><Ico d={I.back} s={18} /></span>
          <b style={{ marginRight: "auto" }}>Alarms</b>
          <span className={p.round}><Ico d={I.search} s={18} /></span>
        </div>
      </div>
      <div className={`${p.glassPill} ${p.alFilter}`}>
        <i className={`${p.segThumb} ${major ? p.thumbMaj : p.thumbCrit}`} style={{ transform: `translateX(${major ? 100 : 0}%)` }} />
        {["Critical", "Major", "Minor"].map((k, i) => (
          <span key={k} className={(major ? i === 1 : i === 0) ? p.segTxtOnW : ""}>{k} <Num v={counts[i]} /></span>
        ))}
      </div>
      <HomeBar />
    </div>
  );
}
