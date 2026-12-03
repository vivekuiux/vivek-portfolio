import Link from "next/link";
import { ask, lab, lastLine, learnings, meta, mistakes, place, result, tool } from "@/content/case-glass";
import GlassHero from "./GlassHero";
import SizeRule from "./SizeRule";
import GlassCheck from "./GlassCheck";
import { CountUp, RevealScope } from "./Motion";
import { AlarmsScreen, HomeScreen, MapScreen, Phone, VenueScreen } from "./GlassScreens";
import s from "./Case.module.css";
import g from "./Glass.module.css";

// Case study 03 · iOS glass migration.
// Not "I built a plugin". The plugin was easy. Its mistakes became design rules.
// ask → the tool (short, honest) → what it got wrong (the heart) → try it → result → checks → learned.

export default function CaseGlass() {
  const { fill, size, white, later } = mistakes;
  return (
    <div className={s.page} data-glass-page>
      <RevealScope />
      <header className={s.bar}>
        <Link href="/" className={s.back}>← Vivek Shitwal</Link>
        <span className={s.barMeta}>Case study 03 / 04</span>
      </header>

      {/* ── HERO ── */}
      <section className={`${s.hero} ${g.heroIn}`}>
        <p className={s.kicker}>{meta.kicker} · 5 min read</p>
        <h1 className={s.h1}>{meta.title}</h1>
        <div className={`${s.heroGrid} ${g.heroGrid}`}>
          <p className={s.thesis}>{meta.sub}</p>
          <GlassHero />
        </div>
        <dl className={`${s.facts} ${g.facts5}`}>
          {meta.facts.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
      </section>

      {/* ── 01 THE ASK ── */}
      <section className={s.sec}>
        <p className={s.secNo}>01 · The ask</p>
        <h2 className={`${s.h2} ${g.h2Wide}`}>{ask.title}</h2>
        <p className={g.big}>{ask.statement}</p>
        <div className={g.anat}>
          <svg viewBox="0 0 500 300" className={g.anatSvg} role="img" aria-label="Glass, pulled apart: a blur layer, a see-through white layer and a thin edge, stacked over the content.">
            <defs>
              <linearGradient id="gq" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7FA8F2" /><stop offset="1" stopColor="#F0A1B4" /></linearGradient>
            </defs>
            {[
              { y: 196, f: "url(#gq)", s: "none", l: "What's behind" },
              { y: 142, f: "rgba(127,168,242,0.35)", s: "none", l: "1 · Blur" },
              { y: 88, f: "rgba(255,255,255,0.55)", s: "#D4D4D4", l: "2 · See-through white" },
              { y: 34, f: "none", s: "#0A0A0A", l: "3 · Thin edge" },
            ].map((p, i) => (
              <g key={p.l} className={g.layerP} style={{ ["--dy" as string]: `${196 - p.y}px`, ["--i" as string]: 3 - i }}>
                <path d={`M 40 ${p.y + 30} L 130 ${p.y} L 290 ${p.y} L 200 ${p.y + 30} Z`} fill={p.f} stroke={p.s === "none" ? "rgba(10,10,10,0.18)" : p.s} strokeWidth={1.5} />
                <text x={306} y={p.y + 20} className={g.anatT}>{p.l}</text>
              </g>
            ))}
          </svg>
          <ol className={g.layers}>
            {ask.layers.map((l, i) => (<li key={l.k}><i>{i + 1}</i><b>{l.k}</b><span>{l.d}</span></li>))}
          </ol>
        </div>
        <div className={g.hard}>
          <p className={g.hardK}>Why doing it by hand was a bad idea</p>
          {ask.hard.map((h) => (<p key={h.k}><b>{h.k}</b> {h.d}</p>))}
        </div>
      </section>

      {/* ── 02 THE TOOL ── */}
      <section className={s.sec}>
        <p className={s.secNo}>02 · The tool</p>
        <h2 className={s.h2}>{tool.title}</h2>
        <p className={s.lede}>{tool.lede}</p>
        <figure className={`${g.shot} ${g.scanShot}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={tool.shot.src} width={tool.shot.w} height={tool.shot.h} alt={tool.shot.alt} loading="lazy" decoding="async" />
          <figcaption className={g.cap}>One click on a device card.</figcaption>
        </figure>
        <p className={g.presetsK}>{tool.presetsTitle}</p>
        <div className={g.presetRow}>
          {tool.presets.map((p) => (
            <div key={p.k} className={g.preset}>
              <div className={g.pSwatch} aria-hidden="true">
                <i className={g.pBlobA} /><i className={g.pBlobB} /><i className={g.pBlobC} />
                <div className={g.pGlass} style={{ backdropFilter: `blur(${p.blur / 2}px) saturate(160%)`, WebkitBackdropFilter: `blur(${p.blur / 2}px) saturate(160%)`, background: `rgba(255,255,255,${p.fill / 100 + 0.12})`, borderColor: `rgba(255,255,255,${p.stroke / 100 + 0.35})` }}>
                  <span>{p.sample}</span>
                </div>
              </div>
              <b>{p.k}</b>
              <dl><div><dt>Blur</dt><dd>{p.blur}</dd></div><div><dt>White</dt><dd>{p.fill}%</dd></div><div><dt>Edge</dt><dd>{p.stroke}%</dd></div></dl>
              <span>{p.d}</span>
            </div>
          ))}
        </div>
        <p className={g.honest}>{tool.honest}</p>
      </section>

      {/* ── 03 WHAT IT GOT WRONG ── */}
      <section className={s.sec}>
        <p className={s.secNo}>03 · What the tool got wrong</p>
        <h2 className={s.h2}>{mistakes.title}</h2>
        <p className={s.lede}>{mistakes.lede}</p>

        {/* mistake 1 */}
        <article className={g.mk} aria-labelledby="mk1">
          <p className={g.mkNo}>Mistake 1</p>
          <h3 id="mk1" className={g.mkWhat}>{fill.what}</h3>
          <p className={g.mkD}>{fill.d}</p>
          <div className={g.btnPair}>
            <figure><span className={g.tagBad}>What the tool did</span><div className={g.btnStage}><span className={g.btnWhite}>Button<i className={g.sweep} /></span></div></figure>
            <figure><span className={g.tagGood}>Fixed</span><div className={g.btnStage}><span className={g.btnBlue}>Button<i className={g.sweep} /></span></div></figure>
          </div>
          <p className={g.rule1}><span>Rule</span>{fill.rule}</p>
        </article>

        {/* mistake 2 */}
        <article className={g.mk} aria-labelledby="mk2">
          <p className={g.mkNo}>Mistake 2</p>
          <h3 id="mk2" className={g.mkWhat}>{size.what.split("27")[0]}<CountUp to={27} ms={1100} />{size.what.split("27")[1]}</h3>
          <p className={g.mkD}>{size.d.split("86")[0]}<CountUp to={86} ms={1300} />{size.d.split("86")[1]}</p>
          <div className={g.reports}>
            <p><span className={g.tagBad}>First run</span><code>{size.before}</code></p>
            <p className={g.repMid}>{size.mid}</p>
            <p><span className={g.tagBad}>After my fix</span><code>{size.after}</code></p>
          </div>
          <SizeRule />
          <p className={g.rule1}><span>Rule</span>{size.rule}</p>
          <p className={g.mkFix}>{size.fix}</p>
        </article>

        {/* mistake 3 */}
        <article className={g.mk} aria-labelledby="mk3">
          <p className={g.mkNo}>Mistake 3</p>
          <h3 id="mk3" className={g.mkWhat}>{white.what}</h3>
          <p className={g.mkD}>{white.d}</p>
          <div className={g.pair}>
            {[white.a, white.b].map((im, i) => (
              <figure key={im.src}>
                <span className={i ? g.tagGood : g.tagBad}>{i ? "Colour behind" : "White behind"}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={im.src} width={im.w} height={im.h} alt={im.alt} loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
          <p className={g.rule1}><span>Rule</span>{white.rule}</p>
          <p className={g.mkFix}>{white.fix}</p>
        </article>

        {/* found later */}
        <article className={`${g.mk} ${g.mkLater}`} aria-labelledby="mk4">
          <p className={g.mkNo}>{later.k}</p>
          <h3 id="mk4" className={g.mkWhat}>{later.what}</h3>
          <p className={g.mkD}>{later.d}</p>
          <figure className={g.shot}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={later.img.src} width={later.img.w} height={later.img.h} alt={later.img.alt} loading="lazy" decoding="async" />
            <div className={g.cbars} role="img" aria-label="Contrast of white text. Green card: 2.1 to 1 before, 1.9 to 1 after. Red card: 2.7 to 1 before, 2.3 to 1 after. Needed: 4.5 to 1.">
              {[["Green card", 2.1, 1.9, "#34C46A"], ["Red card", 2.7, 2.3, "#F26D6D"]].map(([k, a, b, c]) => (
                <div key={k as string} className={g.cbar}>
                  <span>{k as string}</span>
                  <div className={g.cTrack}>
                    <i style={{ ["--a" as string]: `${((a as number) / 5) * 100}%`, ["--b" as string]: `${((b as number) / 5) * 100}%`, background: c as string }} />
                    <em className={g.cNeed}>{k === "Green card" && <small>4.5 needed</small>}</em>
                  </div>
                  <b><s>{(a as number).toFixed(1)}</s> → {(b as number).toFixed(1)}:1</b>
                </div>
              ))}
            </div>
          </figure>
          <p className={g.rule1}><span>Rule</span>{later.rule}</p>
        </article>
      </section>

      {/* ── 04 WHERE GLASS BELONGS ── */}
      <section className={s.sec}>
        <p className={s.secNo}>04 · Where glass belongs</p>
        <h2 className={`${s.h2} ${g.h2Wide}`}>{place.title}</h2>
        <p className={s.lede}>{place.lede}</p>
        <div className={g.realPairs}>
          {place.real.map((r) => (
            <article key={r.k} className={g.realPair}>
              <p className={r.ok ? g.tagGood : g.tagBad}>{r.ok ? "Works" : "Doesn't work"}</p>
              <h3 className={g.realK}>{r.k}</h3>
              <p className={g.realD}>{r.d}</p>
              <div className={g.realImgs}>
                {[r.a, r.b].map((im, i) => (
                  <figure key={im.src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={im.src} width={im.w} height={im.h} alt={im.alt} loading="lazy" decoding="async" />
                    <figcaption>{i ? "Glass" : "Flat"}</figcaption>
                  </figure>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className={g.mineTitle}>{place.mineTitle}</p>
        <div className={g.mine}>
          {place.mine.map((m, i) => (
            <figure key={m.k} className={g.mineItem}>
              <Phone label={`${m.k} screen, my glass redesign. ${m.d}`}>
                {i === 0 ? <HomeScreen mode="right" /> : i === 1 ? <VenueScreen /> : i === 2 ? <MapScreen /> : <AlarmsScreen />}
              </Phone>
              <figcaption><b>{m.k}</b><span>{m.d}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ── 05 TRY IT ── */}
      <section className={s.sec}>
        <p className={s.secNo}>05 · Try it</p>
        <h2 className={s.h2}>{lab.title}</h2>
        <p className={s.lede}>{lab.lede}</p>
        <GlassCheck />
      </section>

      {/* ── 05 THE RESULT ── */}
      <section className={s.sec}>
        <p className={s.secNo}>06 · The result</p>
        <h2 className={s.h2}>{result.title}</h2>
        <div className={g.time}>
          <div><span className={g.tagBad}>Before</span><b className={g.strike}>{result.time.before.n}</b><p>{result.time.before.l}</p></div>
          <span className={g.timeArrow} aria-hidden="true">→</span>
          <div><span className={g.tagGood}>Now</span><b>{result.time.after.n}</b><p>{result.time.after.l}</p></div>
        </div>
        <div className={g.counted}>
          {result.counted.map((c) => { const m = c.n.match(/^(\d+)(.*)$/); return (<div key={c.l}><b>{m ? <><CountUp to={+m[1]} />{m[2]}</> : c.n}</b><span>{c.l}</span></div>); })}
        </div>
        <div className={g.beyond}>
          <p className={g.beyondK}>{result.beyond.k}</p>
          {result.beyond.rows.map((r) => (<div key={r.k}><b>{r.k}</b><span>{r.d}</span></div>))}
        </div>
      </section>

      {/* ── 07 LEARNED ── */}
      <section className={s.sec}>
        <p className={s.secNo}>07 · What I learned</p>
        <h2 className={s.h2}>Three things <em>I&apos;ll keep.</em></h2>
        <ol className={g.learn}>
          {learnings.map((l, i) => (<li key={l.k}><i>{i + 1}</i><b>{l.k}</b><span>{l.d}</span></li>))}
        </ol>
        <p className={g.last}>{lastLine}</p>
      </section>

      <footer className={s.next}>
        <span>Next case study</span>
        <Link href="/work/digital-wellness">Digital Wellness <em>Experience</em> →</Link>
      </footer>
    </div>
  );
}
