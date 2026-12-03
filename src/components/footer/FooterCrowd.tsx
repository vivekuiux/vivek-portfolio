"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { links, person } from "@/content/site";
import Person, { CrowdDefs } from "./crowd/Person";
import { Email } from "./shared";
import s from "./Crowd.module.css";

// ───────────────────────────────────────────────────────────────
//  Footer — a short story, told by scrolling:
//   1. Everyone's stuck: a crowd fighting with bad interfaces.
//   2. Then someone listens: I walk in, and each person I pass gets fixed.
//   3. Then it scales: I stop, and the fix spreads to everyone.
//   4. Made for people: everyone's fine. Who's next? → contact.
//
//  ME_PHOTO: set to a cut-out photo (e.g. "/me/cutout.png") to replace
//  the drawn me. DRAFT copy below; edit freely.
// ───────────────────────────────────────────────────────────────

const ME_PHOTO: string | null = null;

const CHAPTERS = [
  { title: <>Everyone&apos;s <em>stuck.</em></> },
  { title: <>Then someone <em>listens.</em></> },
  { title: <>Then it <em>scales.</em></> },
  { title: <>Made for <em>people.</em></> },
];
const SAYS = ["", "Let me take a look.", "Fixed once. Shipping it to everyone.", "Done. Who's next? →"];

// what's on their screens: stuck → fixed
const SCREENS: { bad: string; btns?: string[]; spin?: boolean; good: string }[] = [
  { bad: "Error 0x80004005. Something went wrong.", btns: ["OK"], good: "Saved" },
  { bad: "OTP expired. Resend in 59s", good: "Verified" },
  { bad: "Loading… 12%", spin: true, good: "Loaded" },
  { bad: "Password needs 1 capital, 1 number, 1 symbol, 1 hieroglyph", good: "Signed in" },
  { bad: "Select all squares with traffic lights", good: "You're in" },
  { bad: "Are you sure?", btns: ["Yes", "No", "Maybe"], good: "Undo is right there" },
  { bad: "Payment failed. Try again later.", good: "Paid" },
  { bad: "We value your privacy", btns: ["Accept all"], good: "Done" },
  { bad: "Step 3 of 14", good: "Booked in 3 taps" },
  { bad: "Session timed out", good: "Picked up where I left" },
  { bad: "404. Page not found.", good: "Found it" },
  { bad: "Update required (2.3 GB)", good: "Updated quietly" },
  { bad: "This field is required*", good: "Sent" },
  { bad: "Your call is important to us", good: "Sorted in one chat" },
];

// rows of the crowd: back (small, just grumbling), middle and front (with screens)
const ROWS = [
  { n: 11, scale: 0.6, bottom: 50, seed: 100, screens: false, z: 1 },
  { n: 9, scale: 0.8, bottom: 27, seed: 300, screens: false, z: 2 },
  { n: 7, scale: 1, bottom: -2, seed: 500, screens: true, z: 4 },
];

// how long the whole story takes to play (ms), once you reach the footer
// the timeline, in ms
// 0–1.2 s stuck · 1.2–2.5 s I walk in · 2.5–4.0 s the fix spreads · 4.0 s made for people
const STORY_MS = 4000;
const STUCK_MS = 1200, WALK_MS = 1300, SPREAD_AT = 2500, SPREAD_MS = 1400, END_AT = 4000;

// where I am (in % of the width) at story progress p (0–1), and when each person gets fixed
const START = STUCK_MS / STORY_MS, ARRIVE = (STUCK_MS + WALK_MS) / STORY_MS, ME_FROM = -12, ME_TO = 50;
const meX = (p: number) => ME_FROM + (ME_TO - ME_FROM) * Math.max(0, Math.min(1, (p - START) / (ARRIVE - START)));
const fixAt = (x: number) => (x <= ME_TO ? START + ((x - 2 - ME_FROM) / (ME_TO - ME_FROM)) * (ARRIVE - START) : (SPREAD_AT + ((x - ME_TO) / (100 - ME_TO)) * SPREAD_MS) / STORY_MS);

type Member = { x: number; row: number; seed: number; screen: number; mobile: boolean };
function buildCrowd(): Member[] {
  const out: Member[] = [];
  let sc = 0;
  ROWS.forEach((r, ri) => {
    for (let i = 0; i < r.n; i++) {
      if (ri === 2 && i === Math.floor(r.n / 2)) continue; // that's where I end up standing
      const jitter = (((r.seed + i) * 37) % 9) - 4;
      const x = ((i + 0.5) / r.n) * 100 + jitter * 0.5 - (ri === 1 ? 3 : 0);
      // on phones only every other person shows
      const mobile = ri === 1 ? i % 2 === 1 : i % 2 === 0;
      out.push({ x: Math.round(x * 10) / 10, row: ri, seed: r.seed + i, screen: r.screens ? sc++ % SCREENS.length : -1, mobile });
    }
  });
  return out;
}
const CROWD = buildCrowd();

export default function FooterCrowd() {
  const section = useRef<HTMLElement>(null);
  const people = useRef<(HTMLDivElement | null)[]>([]);
  const me = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(0);
  const [arrived, setArrived] = useState(false); // the first title plays when you actually reach the footer

  useEffect(() => {
    const sec = section.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // ONE scroll: once the footer is in view, the whole story plays by itself
    let raf = 0, ch = -1, seen = false, startAt = -1;
    const inView = () => sec.getBoundingClientRect().top < window.innerHeight * 0.35;
    const arrive = () => {
      if (!seen && inView()) { seen = true; setArrived(true); }
    };
    window.addEventListener("scroll", arrive, { passive: true });
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!section.current || !me.current) return; // leaving the page: elements are gone, the loop stops on cleanup
      arrive();
      const top = sec.getBoundingClientRect().top;
      if (startAt < 0 && inView()) startAt = now;
      if (top > window.innerHeight * 0.9) startAt = -1; // scrolled away: play again next time
      const p = startAt < 0 ? 0 : reduce ? 1 : Math.min(1, (now - startAt) / STORY_MS);
      CROWD.forEach((c, i) => people.current[i]?.classList.toggle(s.fixed, p >= fixAt(c.x)));
      const m = me.current!;
      m.style.left = `${meX(p).toFixed(2)}%`;
      m.classList.toggle(s.walking, p > START && p < ARRIVE);
      const next = p < START ? 0 : p < ARRIVE + 0.02 ? 1 : p < END_AT / STORY_MS ? 2 : 3;
      if (next !== ch) { ch = next; setChapter(next); }
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", arrive); };
  }, []);

  const c = CHAPTERS[chapter];
  return (
    <footer id="contact" aria-labelledby="foot-title">
      <CrowdDefs />
      <section ref={section} className={s.story}>
        <div className={s.stage}>
          <div className={`${s.copy} ${arrived ? "" : s.waiting}`} key={`${chapter}-${arrived}`}>
            <h2 id="foot-title" className={s.title}>{c.title}</h2>
          </div>

          <div className={s.contact}>
            <span className={s.kicker}>Get in touch</span>
            <Email />
            <nav className={s.links} aria-label="Elsewhere">
              <a href={links.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
              <a href={links.resume}>Résumé →</a>
            </nav>
          </div>

          <div className={s.crowd} aria-hidden="true">
            {CROWD.map((p, i) => {
              const row = ROWS[p.row], sc = p.screen >= 0 ? SCREENS[p.screen] : null;
              return (
                <div key={i} ref={(el) => { people.current[i] = el; }} className={`${s.p} ${p.mobile ? "" : s.deskOnly}`}
                  style={{ "--x": p.x, "--b": row.bottom + ((p.seed * 13) % 7) - 3, "--s": row.scale, "--r": `${((p.seed * 7) % 9) - 4}deg`, "--d": `${-((p.seed * 31) % 100) / 100}s`, zIndex: row.z } as CSSProperties}>
                  <div className={s.fig}><Person seed={p.seed} /></div>
                  {sc ? (
                    <div className={s.pop}>
                      <div className={s.bad}>
                        <span className={s.x}>×</span>
                        {sc.spin && <i className={s.spin} />}
                        <span>{sc.bad}</span>
                        {sc.btns && <span className={s.btns}>{sc.btns.map((b) => <b key={b}>{b}</b>)}</span>}
                      </div>
                      <div className={s.good}>✓ {sc.good}</div>
                    </div>
                  ) : (
                    <div className={s.grr}><span className={s.bad}>{p.seed % 2 ? "#@%!" : "??"}</span><span className={s.good}>✓</span></div>
                  )}
                </div>
              );
            })}

            {/* me */}
            <div ref={me} className={s.me}>
              {chapter > 0 && (
                chapter === 3
                  ? <a className={s.say} href={`mailto:${person.email}`}>{SAYS[3]}</a>
                  : <span className={s.say} key={chapter}>{SAYS[chapter]}</span>
              )}
              <div className={s.meFig}>
                {ME_PHOTO
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={ME_PHOTO} alt="" />
                  : <Person seed={7} me />}
              </div>
              <span className={s.meTag}>Vivek</span>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
