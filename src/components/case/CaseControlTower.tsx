import Link from "next/link";
import { counted, decisions, gallery, howIDesign, learnings, led, meta, outcomes, people, principles, problem, understand } from "@/content/case-control-tower";
import { DesignLoop, PoleHero } from "./TowerDiagrams";
import ScenarioPlayer from "./Scenario";
import BeforeAfter from "./BeforeAfter";
import AlgoWireframes from "./AlgoWireframes";
import s from "./Case.module.css";
import t from "./Tower.module.css";

// Case study 02 · AI + IoT control tower (product and client not named).
// Product first, thinking first: challenge → making sense of it → my rules →
// 4 decisions (short text, big screens) → how I design (prototype + Claude + design system)
// → people → result → learned.

export default function CaseControlTower() {
  return (
    <div className={s.page}>
      <header className={s.bar}>
        <Link href="/" className={s.back}>← Vivek Shitwal</Link>
        <span className={s.barMeta}>Case study 02 / 04</span>
      </header>

      {/* ── HERO ── */}
      <section className={s.hero}>
        <p className={s.kicker}>{meta.kicker} · 5 min read</p>
        <h1 className={s.h1}>{meta.title}</h1>
        <div className={s.heroGrid}>
          <p className={s.thesis}>{meta.sub}</p>
          <PoleHero />
        </div>
        <dl className={`${s.facts} ${t.facts4}`}>
          {meta.facts.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
      </section>

      {/* ── 01 THE CHALLENGE ── */}
      <section className={s.sec}>
        <p className={s.secNo}>01 · The challenge</p>
        <h2 className={`${s.h2} ${t.h2Wide}`}>{problem.title}</h2>
        <p className={t.stV}>{problem.statement}</p>
        <p className={t.challenge}>{problem.challenge}</p>
      </section>

      {/* ── 02 MAKING SENSE OF IT ── */}
      <section className={s.sec}>
        <p className={s.secNo}>02 · Making sense of it</p>
        <h2 className={s.h2}>{understand.title}</h2>
        <p className={s.lede}>{understand.lede}</p>
        <ol className={t.four}>
          {understand.steps.map((st, i) => (<li key={st.k}><i>{i + 1}</i><b>{st.k}</b><span>{st.d}</span></li>))}
        </ol>
        <p className={t.after}>{understand.after}</p>
        <ScenarioPlayer />
      </section>

      {/* ── 03 HOW I THINK ── */}
      <section className={s.sec}>
        <p className={s.secNo}>03 · How I think</p>
        <h2 className={s.h2}>{principles.title}</h2>
        <p className={s.lede}>{principles.lede}</p>
        <ol className={t.rules4}>
          {principles.rules.map((r, i) => (
            <li key={r.k}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={r.icon} /></svg>
              <i>Rule {i + 1}</i>
              <b>{r.k}</b>
              <span>{r.d}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* ── 04 DECISIONS ── */}
      <section className={s.sec}>
        <p className={s.secNo}>04 · The decisions</p>
        <h2 className={s.h2}>Four questions, <em>four answers.</em></h2>
        {decisions.map((d, i) => (
          <article key={d.id} className={t.dk} aria-labelledby={`dk-${d.id}`}>
            <div className={t.dkHead}>
              <p className={t.thinkMeta}><span>Decision {i + 1}</span><span>· rule {d.rule}</span></p>
              <h3 id={`dk-${d.id}`} className={t.thinkTitle}>{d.title}</h3>
              <p className={t.thinkQ}>{d.question}</p>
            </div>
            <div className={t.dkChoice}>
              {d.no.map((n) => (<p key={n} className={t.dkNo}><span aria-hidden="true">✕</span>{n}<em className={s.srOnly}> (not chosen)</em></p>))}
              <p className={t.dkYes}><span aria-hidden="true">✓</span>{d.yes}</p>
              <p className={t.dkWhy}>{d.why}</p>
            </div>
            {d.sketch && <div className={t.dkSketch}><AlgoWireframes /></div>}
            <BeforeAfter before={d.before} after={d.after} />
          </article>
        ))}
      </section>

      {/* ── 05 HOW I DESIGN ── */}
      <section className={s.sec}>
        <p className={s.secNo}>05 · How I design and work</p>
        <h2 className={s.h2}>{howIDesign.title}</h2>
        <p className={s.lede}>{howIDesign.lede}</p>

        <div className={t.led}>
          <p className={t.ledK}>{led.title}</p>
          <div className={t.ledGrid}>
            {led.rows.map((r) => (
              <div key={r.k}>
                <svg viewBox="0 0 24 24" fill="none" stroke="#0A0A0A" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={r.icon} /></svg>
                <b>{r.k}</b><span>{r.d}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={`${t.people} ${t.people3}`}>
          {people.rows.map((r) => (<div key={r.k}><b>{r.k}</b><span>{r.d}</span></div>))}
        </div>

        <div className={t.loopRow}>
          <div className={t.loopWrap}><DesignLoop /></div>
          <div className={t.loopSide}>
            <p className={t.after}>{howIDesign.loopNote}</p>
            <div className={t.rulesStack}>
              {howIDesign.rules.map((r) => (<div key={r.rule}><p>{r.went}</p><b>{r.rule}</b></div>))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 07 THE RESULT ── */}
      <section className={s.sec}>
        <p className={s.secNo}>06 · The result</p>
        <h2 className={s.h2}>Live, and <em>simple to use.</em></h2>
        <div className={t.outcomes3}>
          {outcomes.map((o) => (<div key={o.big}><b>{o.big}</b><p>{o.l}</p></div>))}
        </div>
        <div className={t.counted}>
          {counted.rows.map((r) => (
            <div key={r.l}>
              <p className={t.cutN}><s>{r.from}</s><span aria-hidden="true">→</span><b>{r.to}</b></p>
              <p className={t.countedL}>{r.l}</p>
            </div>
          ))}
        </div>
        <p className={t.countedNote}>{counted.note}</p>
        <div className={t.gallery}>
          {gallery.map((g) => (
            <figure key={g.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src} width={2000} height={g.h} alt={g.cap} loading="lazy" decoding="async" />
              <figcaption>{g.cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── 08 WHAT I LEARNED ── */}
      <section className={s.sec}>
        <p className={s.secNo}>07 · What I learned</p>
        <h2 className={s.h2}>Three things <em>I&apos;ll keep.</em></h2>
        <ol className={t.learn}>
          {learnings.map((l, i) => (<li key={l.k}><i>{i + 1}</i><b>{l.k}</b><span>{l.d}</span></li>))}
        </ol>
      </section>

      <footer className={s.next}>
        <span>Next case study</span>
        <Link href="/work/ios-glass-migration">iOS Glass <em>Migration</em> →</Link>
      </footer>
    </div>
  );
}
