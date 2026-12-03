import Link from "next/link";
import { chat, decision, journey, lastLine, learnings, meta, problem, result, site } from "@/content/case-wellness";
import BookingChat from "./BookingChat";
import { JourneyMap, StepsRace } from "./Journey";
import MovesViewer from "./MovesViewer";
import { CountUp, RevealScope } from "./Motion";
import s from "./Case.module.css";
import g from "./Glass.module.css";
import w from "./Wellness.module.css";

// Case study 04 · Digital wellness (REVIV India).
// Story: people came, few booked → follow one visitor → the big call (chat, not a form)
// → the chat, screen by screen → the website around it → result → learned.

const ICON = {
  find: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",
  trust: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z",
  book: "M4 6h16v14H4zM4 10h16M9 3v4M15 3v4",
};

export default function CaseWellness() {
  return (
    <div className={s.page} data-glass-page>
      <RevealScope />
      <header className={s.bar}>
        <Link href="/" className={s.back}>← Vivek Shitwal</Link>
        <span className={s.barMeta}>Case study 04 / 04</span>
      </header>

      {/* ── HERO ── */}
      <section className={`${s.hero} ${g.heroIn}`}>
        <p className={s.kicker}>{meta.kicker} · 5 min read</p>
        <h1 className={s.h1}>{meta.title}</h1>
        <div className={`${s.heroGrid} ${w.heroGrid}`}>
          <p className={s.thesis}>{meta.sub}</p>
          <figure className={w.heroChat}>
            <BookingChat />
            <figcaption>Tap through it. This is the real booking flow.</figcaption>
          </figure>
        </div>
        <dl className={`${s.facts} ${g.facts5}`}>
          {meta.facts.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
      </section>

      {/* ── 01 THE PROBLEM ── */}
      <section className={s.sec}>
        <p className={s.secNo}>01 · The problem</p>
        <h2 className={s.h2}>{problem.title}</h2>
        <p className={s.lede}>{problem.lede}</p>
        <div className={w.walls}>
          {problem.blocks.map((b, i) => (
            <div key={b.k} className={w.wall} style={{ ["--i" as string]: i }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#B42318" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={[ICON.find, ICON.trust, ICON.book][i]} /></svg>
              <b>{b.k}</b>
              <span>{b.d}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── 02 FOLLOWING ONE VISITOR ── */}
      <section className={s.sec}>
        <p className={s.secNo}>02 · Following one visitor</p>
        <h2 className={s.h2}>{journey.title}</h2>
        <p className={s.lede}>{journey.lede}</p>
        <JourneyMap />
      </section>

      {/* ── 03 THE BIG DECISION ── */}
      <section className={s.sec}>
        <p className={s.secNo}>03 · The big decision</p>
        <h2 className={s.h2}>{decision.title}</h2>
        <p className={s.lede}>{decision.lede}</p>
        <ol className={w.options}>
          {decision.options.map((o, i) => (
            <li key={o.k} className={o.ok ? w.optYes : w.optNo} style={{ ["--i" as string]: i }}>
              <span className={w.optMark} aria-hidden="true">{o.ok ? "✓" : "✕"}</span>
              <b>{o.k}</b>
              <span>{o.d}</span>
            </li>
          ))}
        </ol>
        <StepsRace />
        <div className={w.cost}>
          <p className={w.costK}>{decision.gaveUp.k}</p>
          <p>{decision.gaveUp.d}</p>
        </div>
      </section>

      {/* ── 04 THE CHAT ── */}
      <section className={s.sec}>
        <p className={s.secNo}>04 · Designing the chat</p>
        <h2 className={s.h2}>{chat.title}</h2>
        <p className={s.lede}>Each screen answers one question, with buttons instead of typing.</p>
        <div className={w.screens}>
          {chat.screens.map((sc, i) => (
            <figure key={sc.src} className={`${g.shot} ${w.screen}`} style={{ ["--i" as string]: i }}>
              <span className={w.screenNo}>{i + 1}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sc.src} width={sc.w} height={sc.h} alt={`${sc.k}. ${sc.d}`} loading="lazy" decoding="async" />
              <figcaption><b>{sc.k}</b><span>{sc.d}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── 05 THE WEBSITE ── */}
      <section className={s.sec}>
        <p className={s.secNo}>05 · The website around it</p>
        <h2 className={`${s.h2} ${w.h2Wide}`}>{site.title}</h2>
        <p className={s.lede}>{site.lede}</p>
        <MovesViewer />
        <p className={w.pagesK}>{site.pagesTitle}</p>
        <div className={w.pages}>
          {site.pages.map((pg) => (
            <figure key={pg.k} className={w.page}>
              <div className={w.browser}>
                <div className={w.browserBar}><i /><i /><i /><span className={w.tabName}>{pg.k}</span></div>
                <div className={w.browserView}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={pg.img.src} width={pg.img.w} height={pg.img.h} alt={pg.img.alt} loading="lazy" decoding="async" />
                  <span className={w.waFloat} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFFFFF"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm4.4 12.6c-.2.5-1.1 1-1.6 1-.4.1-.9.1-1.5-.1-.3-.1-.8-.3-1.4-.5-2.4-1-4-3.5-4.1-3.7-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.3.5-.3.6-.3h.5c.1 0 .4 0 .5.4l.7 1.7c.1.1.1.3 0 .4l-.3.5-.3.3c-.1.1-.2.3-.1.5.1.2.6 1 1.3 1.6.9.8 1.6 1 1.8 1.1.2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3.1.1.1.6-.1 1.1z" /></svg>
                  </span>
                </div>
              </div>
            </figure>
          ))}
        </div>
        <div className={w.brand}>
          <div className={w.swatches} aria-hidden="true">
            {["#0B20B6", "#041E42", "#F2F2F2", "#222721"].map((c) => <i key={c} style={{ background: c }} />)}
          </div>
          <p>{site.brand}</p>
        </div>
      </section>

      {/* ── 06 THE RESULT ── */}
      <section className={s.sec}>
        <p className={s.secNo}>06 · The result</p>
        <h2 className={s.h2}>{result.title}</h2>
        <div className={w.nums}>
          {result.rows.map((r) => {
            const m = r.n.match(/^(\d+)(.*)$/);
            return (<div key={r.l}><b>{m ? <><CountUp to={+m[1]} />{m[2]}</> : r.n}</b><span>{r.l}</span></div>);
          })}
        </div>
        <div className={w.lines}>
          {result.lines.map((l) => <p key={l}>{l}</p>)}
        </div>
      </section>

      {/* ── 07 WHAT I LEARNED ── */}
      <section className={s.sec}>
        <p className={s.secNo}>07 · What I learned</p>
        <h2 className={s.h2}>Three things <em>I&apos;ll keep.</em></h2>
        <ol className={w.learn}>
          {learnings.map((l, i) => (<li key={l.k}><i>{i + 1}</i><b>{l.k}</b><span>{l.d}</span></li>))}
        </ol>
        <p className={w.last}>{lastLine}</p>
      </section>

      <footer className={s.next}>
        <span>Next case study</span>
        <Link href="/work/enterprise-networks">Visualizing <em>enterprise networks</em> →</Link>
      </footer>
    </div>
  );
}
