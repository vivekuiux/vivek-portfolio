"use client";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { person } from "@/content/site";
import { Email, FooterBar } from "./shared";
import s from "./Credits.module.css";

// ───────────────────────────────────────────────────────────────
//  Footer — "Roll credits"
//  The site ends the way a film does: the page turns into a reel,
//  the end credits roll, "The End" lands (then gets a question mark),
//  and a post-credits scene pitches the sequel: your project.
//
//  DRAFT copy. Edit the credits freely.
// ───────────────────────────────────────────────────────────────

type Row = [string, ReactNode];
const GROUPS: { head: string; rows: Row[] }[] = [
  {
    head: "Cast",
    rows: [
      ["Starring", "You, for scrolling all the way here"],
      ["Also starring", "Every user I've designed for"],
      ["Featuring", "A very loyal cursor"],
    ],
  },
  {
    head: "Crew",
    rows: [
      ["Directed by", "Vivek Shitwal"],
      ["Written by", "Vivek Shitwal"],
      ["Research & interviews", "Vivek, and many very patient users"],
      ["Interaction design", "Vivek Shitwal"],
      ["Visual design", "Vivek Shitwal"],
      ["Pixel pushing", "Vivek, 1px at a time"],
      ["Engineering consultant", "Four years of engineering school"],
      ["Poster department", "Every college fest that needed one"],
      ["Continuity", "Figma version history"],
      ["Catering", "Chai. A lot of chai."],
    ],
  },
  {
    head: "Thanks",
    rows: [
      ["Special thanks", "Every user who said “this is confusing”"],
      ["And", "My teachers, my teams and the internet"],
    ],
  },
];
const CLOSING = [
  "Typeset in IBM Plex and Geist Pixel. Built with Next.js.",
  "Filmed on location in Gurgaon, India.",
];
// behind-the-scenes frames that drift past the credits (placeholders, like the photo section)
const BTS = [
  { side: "l", at: 0.1, take: "Take 14", ratio: "portrait" },
  { side: "r", at: 0.3, take: "Take 3", ratio: "landscape" },
  { side: "l", at: 0.52, take: "Take 27", ratio: "landscape" },
  { side: "r", at: 0.7, take: "Take 1", ratio: "portrait" },
] as const;

const RUNTIME = 4 * 60 + 12; // seconds shown on the timecode by the end
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");

export default function FooterCredits() {
  return (
    <footer id="contact" aria-label="End credits and contact">
      <Credits />
      <PostCredits />
    </footer>
  );
}

/* ── 1 · the credits roll, then The End? ── */
function Credits() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const strips = useRef<HTMLDivElement>(null);
  const code = useRef<HTMLSpanElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const [asked, setAsked] = useState(false);

  useEffect(() => {
    const sec = section.current!, st = stage.current!, ls = list.current!, fs = strips.current!, tc = code.current!, en = end.current!;
    const bts = Array.from(ls.querySelectorAll<HTMLElement>("[data-bts]"));
    let H = 0, CH = 0, raf = 0, q = false;
    const ROLL = 0.74; // share of the scroll spent rolling credits

    const resize = () => {
      H = st.clientHeight; CH = ls.offsetHeight;
      // credits roll a bit slower than you scroll, like a real crawl
      sec.style.height = `${(H + CH) / ROLL / 0.8 + H}px`;
    };
    const progress = () => {
      const r = sec.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      return range > 0 ? clamp(-r.top / range, 0, 1) : 0;
    };
    const frame = () => {
      raf = requestAnimationFrame(frame);
      const p = progress(), t = clamp(p / ROLL, 0, 1);
      const y = H - t * (H + CH);
      ls.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
      // behind-the-scenes frames drift a little faster than the text
      bts.forEach((el) => { el.style.transform = `translate3d(0, ${(-t * (H + CH) * 0.22).toFixed(1)}px, 0)`; });
      // the film edges run with the reel
      fs.style.setProperty("--off", `${(y * 1.0).toFixed(1)}px`);
      // timecode HH:MM:SS:FF
      const sec_ = t * RUNTIME, ff = (sec_ % 1) * 24;
      tc.textContent = `00:${pad(sec_ / 60)}:${pad(sec_ % 60)}:${pad(ff)}`;
      // The End
      const o = smooth(clamp((p - 0.77) / 0.09, 0, 1));
      en.style.opacity = o.toFixed(3);
      en.style.transform = `scale(${(0.94 + 0.06 * o).toFixed(4)})`;
      en.style.visibility = o < 0.01 ? "hidden" : "visible";
      const nq = p > 0.9;
      if (nq !== q) { q = nq; setAsked(nq); }
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(st); ro.observe(ls);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return (
    <section ref={section} className={s.roll} aria-labelledby="credits-title">
      <div ref={stage} className={s.stage}>
        <div ref={strips} className={s.strips} aria-hidden="true"><i /><i /></div>
        <span className={s.reel}>Reel 05 — End credits</span>
        <span className={s.code}><i className={s.rec} /><span ref={code}>00:00:00:00</span></span>

        <div ref={list} className={s.list}>
          <div className={s.opening}>
            <p className={s.small}>A portfolio by</p>
            <h2 id="credits-title" className={s.name}>Vivek <em>Shitwal</em></h2>
          </div>

          {GROUPS.map((g) => (
            <div key={g.head} className={s.group}>
              <h3 className={s.head}>{g.head}</h3>
              <dl className={s.rows}>
                {g.rows.map(([role, who]) => (
                  <div key={role} className={s.row}><dt>{role}</dt><dd>{who}</dd></div>
                ))}
              </dl>
            </div>
          ))}

          <div className={s.closing}>
            {CLOSING.map((l) => <p key={l}>{l}</p>)}
            <p className={s.disclaimer}>No pixels were harmed in the making of this website.<br />A few were nudged 1px to the left.</p>
          </div>

          {BTS.map((b, i) => (
            <figure key={i} data-bts className={`${s.bts} ${b.side === "l" ? s.btsL : s.btsR} ${b.ratio === "landscape" ? s.land : s.port}`} style={{ top: `${b.at * 100}%` }}>
              <div className={s.btsImg}>
                <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M4 7h3l2-2h6l2 2h3v12H4z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                <span>BEHIND THE SCENES</span>
              </div>
              <figcaption>{b.take}</figcaption>
            </figure>
          ))}
        </div>

        <div ref={end} className={s.end} aria-live="polite">
          <p className={s.endWords}>The <em>End{asked ? <span className={s.q}>?</span> : "."}</em></p>
          <p className={`${s.endHint} ${asked ? s.on : ""}`}>Stay for the post-credits scene ↓</p>
        </div>
      </div>
    </section>
  );
}

/* ── 2 · the post-credits scene: pitch the sequel ── */
function PostCredits() {
  const [idea, setIdea] = useState("");
  const [take, setTake] = useState(1);
  const [shut, setShut] = useState(false);
  const date = useRef<HTMLSpanElement>(null);
  const board = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (date.current) date.current.textContent = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date());
    // the clapper snaps once when the scene comes into view
    const el = board.current!;
    let t = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      t = window.setTimeout(() => { setShut(true); t = window.setTimeout(() => setShut(false), 380); }, 500);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); window.clearTimeout(t); };
  }, []);

  const action = (e: FormEvent) => {
    e.preventDefault();
    setShut(true);
    const subject = `Sequel: ${idea.trim() || "a new project"}`;
    const body = `Hi Vivek,\n\nI'd like to make something together:\n${idea.trim() || "(tell me about it here)"}\n\n`;
    window.setTimeout(() => {
      window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setShut(false); setTake((n) => n + 1);
    }, 420);
  };

  return (
    <section className={s.post} aria-labelledby="sequel-title">
      <span className={s.scene}><i className={s.rec} />Post-credits scene</span>
      <div className={s.postGrid}>
        <div className={s.pitch}>
          <h2 id="sequel-title" className={s.sequel}>Every good story gets a <em>sequel.</em></h2>
          <p className={s.lede}>This one&apos;s yours. Tell me what we&apos;re making, and I&apos;ll take it from there.</p>
          <form className={s.form} onSubmit={action}>
            <label htmlFor="idea" className={s.label}>What are we making?</label>
            <div className={s.field}>
              <input id="idea" className={s.input} value={idea} maxLength={60} autoComplete="off"
                placeholder="A banking app people actually like" onChange={(e) => setIdea(e.target.value)} />
              <button type="submit" className={s.action}>Action! <span aria-hidden="true">→</span></button>
            </div>
          </form>
          <Email />
        </div>

        <div ref={board} className={`${s.clap} ${shut ? s.shut : ""}`} aria-hidden="true">
          <div className={s.arm} />
          <div className={s.hinge} />
          <div className={s.board}>
            <div className={s.cell} style={{ gridColumn: "1 / -1" }}>
              <small>Production</small>
              <b className={s.prod}>{idea.trim() || "Untitled (yours)"}</b>
            </div>
            <div className={s.cell}><small>Roll</small><b>06</b></div>
            <div className={s.cell}><small>Scene</small><b>01</b></div>
            <div className={s.cell}><small>Take</small><b>{String(take).padStart(2, "0")}</b></div>
            <div className={s.cell} style={{ gridColumn: "span 2" }}><small>Director</small><b>You + Vivek</b></div>
            <div className={s.cell}><small>Date</small><b><span ref={date}>—</span></b></div>
          </div>
        </div>
      </div>
      <FooterBar />
    </section>
  );
}
