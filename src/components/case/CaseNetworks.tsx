import Link from "next/link";
import { addsUp, chapters, edges, impact, legacy, measured, meta, outcomes, problem, reframe, research } from "@/content/case-networks";
import { HeroNetwork, StateExplorer } from "./Demos";
import Sketch from "./Sketches";
import { BeforeFlow, BuildingProblem, BuildingToMap } from "./Diagrams";
import Shot from "./Shot";
import s from "./Case.module.css";

// Case study 01 · Visualizing Enterprise Networks.
// Problem → how it worked before → what I heard → the reframe → six decisions → results.
// Short words, big diagrams: a recruiter should get it from the pictures alone.

function Impact({ big = false }: { big?: boolean }) {
  return (
    <div className={`${s.impact} ${big ? s.impactBig : ""}`}>
      {impact.map((m) => (
        <div key={m.l}>
          <p className={s.num}><span className={s.from}>{m.from}</span><span className={s.arrow} aria-hidden="true">→</span><span className={s.to}>{m.to}</span></p>
          <p className={s.numL}>{m.l}</p>
        </div>
      ))}
    </div>
  );
}

export default function CaseNetworks() {
  return (
    <div className={s.page}>
      <header className={s.bar}>
        <Link href="/" className={s.back}>← Vivek Shitwal</Link>
        <span className={s.barMeta}>Case study 01 / 04</span>
      </header>

      {/* ── HERO ── */}
      <section className={s.hero}>
        <p className={s.kicker}>{meta.kicker} · 6 min read</p>
        <h1 className={s.h1}>{meta.title}</h1>
        <div className={s.heroGrid}>
          <p className={s.thesis}>{meta.sub}</p>
          <HeroNetwork />
        </div>
        <dl className={s.facts}>
          {meta.facts.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
      </section>

      {/* ── 01 THE PROBLEM ── */}
      <section className={s.sec}>
        <p className={s.secNo}>01 · The problem</p>
        <h2 className={s.h2}>{problem.question}</h2>
        <BuildingProblem />
        <ul className={s.chipsRow}>{problem.facts.map((f) => <li key={f}>{f}</li>)}</ul>
      </section>

      {/* ── 02 BEFORE ── */}
      <section className={s.sec}>
        <p className={s.secNo}>02 · How it worked before</p>
        <h2 className={s.h2}>A loop of walking, <em>writing and waiting.</em></h2>
        <BeforeFlow />
        <figure className={s.legacy}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={legacy.src} width={legacy.w} height={legacy.h} alt={legacy.alt} loading="lazy" decoding="async" />
          <span className={s.blurTag}>Blurred to protect client data</span>
          <figcaption>{legacy.cap}</figcaption>
        </figure>
      </section>

      {/* ── 03 LISTENING ── */}
      <section className={s.sec}>
        <p className={s.secNo}>03 · Listening</p>
        <h2 className={s.h2}>What I heard. <em>What I did.</em></h2>
        <p className={s.lede}>{research.intro}</p>
        <div className={s.insights}>
          {research.insights.map((i) => (
            <div key={i.heard} className={s.insight}>
              <p className={s.heard}>{i.heard}</p>
              <p className={s.so}><span>So →</span> {i.so}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 04 THE REFRAME ── */}
      <section className={`${s.sec} ${s.reframe}`}>
        <p className={s.secNo}>04 · The reframe</p>
        <div className={s.briefs}>
          <p><span>The brief said</span><s>{reframe.brief}</s></p>
          <p><span>What IT teams needed</span><b>{reframe.real}</b></p>
        </div>
        <ol className={s.life}>
          {reframe.stages.map((st, i) => (<li key={st.k}><i>{String(i + 1).padStart(2, "0")}</i><b>{st.k}</b><span>{st.d}</span></li>))}
        </ol>
        <BuildingToMap />
      </section>

      {/* ── 05 DECISIONS ── */}
      <section id="decisions" className={s.sec}>
        <p className={s.secNo}>05 · Six decisions</p>
        <h2 className={s.h2}>How I got there, <em>one decision at a time.</em></h2>
        <ol className={s.index}>
          {chapters.map((c) => (
            <li key={c.id}><a href={`#d-${c.id}`}><span>{c.n}</span><b>{c.name}</b><i>{c.made}</i></a></li>
          ))}
        </ol>

        {chapters.map((c) => (
          <article key={c.id} id={`d-${c.id}`} className={s.decision} aria-labelledby={`t-${c.id}`}>
            <header className={s.dHeadRow}>
              <p className={s.cardNo}>Decision {c.n}</p>
              <h3 id={`t-${c.id}`} className={s.dTitle}>{c.name}</h3>
              <p className={s.dQ}>{c.question}</p>
            </header>

            <ul className={s.options} style={{ ["--n" as string]: c.options.length }}>
              {c.options.map((o) => (
                <li key={o.t} className={o.chosen ? s.optOn : s.optOff}>
                  <div className={s.optArt}><Sketch id={o.sketch} /></div>
                  <p className={s.optName}><span aria-hidden="true">{o.chosen ? "✓" : "✕"}</span>{o.t}</p>
                  {o.why && <p className={s.optWhy}>{o.why}</p>}
                  <span className={s.srOnly}>{o.chosen ? "Chosen." : "Rejected."}</span>
                </li>
              ))}
            </ul>

            <div className={s.reason}>
              <div>
                <p className={s.reasonK}>Why this one</p>
                <p className={s.reasonV}>{c.body}</p>
              </div>
              <div>
                <p className={s.reasonK}>Trade-off</p>
                <p className={s.reasonV}>{c.tradeoff}</p>
              </div>
              <div>
                <p className={s.reasonK}>What it made possible</p>
                <p className={`${s.reasonV} ${s.made}`}>{c.made}</p>
              </div>
            </div>

            {c.first && (
              <figure className={s.first}>
                <div className={s.firstImg}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.first.src} width={c.first.w} height={c.first.h} alt={c.first.alt} loading="lazy" decoding="async" />
                </div>
                <figcaption>
                  <span className={s.firstTag}>✕ First version, rejected</span>
                  <b>{c.first.title}</b>
                  <p>{c.first.why}</p>
                </figcaption>
              </figure>
            )}
            {c.shot && (
              <div className={s.final}>
                {c.first && <span className={s.finalTag}>✓ What shipped</span>}
                <Shot {...c.shot} />
              </div>
            )}
          </article>
        ))}
      </section>

      {/* ── 06 EDGE CASES ── */}
      <section className={s.sec}>
        <p className={s.secNo}>06 · When things go wrong</p>
        <h2 className={s.h2}>Designed for the <em>bad days too.</em></h2>
        <div className={s.edges}>
          {edges.map((e) => (
            <div key={e.k} className={s.edge2}>
              <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#0A0A0A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={e.icon} /></svg>
              <h3>{e.k}</h3>
              <p className={s.edgeWhat}>{e.what}</p>
              <p className={s.edgeHow}><span>→</span>{e.how}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 07 SYSTEM ── */}
      <section className={s.sec}>
        <p className={s.secNo}>07 · The system underneath</p>
        <h2 className={s.h2}>11 devices × 8 states. <em>Every screen uses them.</em></h2>
        <StateExplorer />
      </section>

      {/* ── 07 RESULTS ── */}
      <section className={s.sec}>
        <p className={s.secNo}>08 · Results</p>
        <h2 className={s.h2}>Less walking. <em>More knowing.</em></h2>
        <Impact big />
        <p className={s.measured}><span>How we measured</span>{measured}</p>
        <div className={s.outcomes}>
          {outcomes.map((o) => (<div key={o.big}><b>{o.big}</b><p>{o.l}</p></div>))}
        </div>
        <div className={s.addsUp}>
          <p className={s.addsK}>What that adds up to</p>
          <div className={s.addsGrid}>
            {addsUp.map((a) => (
              <div key={a.l}><b>{a.big}</b><span>{a.l}</span><small>{a.how}</small></div>
            ))}
          </div>
        </div>
      </section>

      <footer className={s.next}>
        <span>Next case study</span>
        <Link href="/work/control-tower">AI + IoT <em>Control Tower</em> →</Link>
      </footer>
    </div>
  );
}
