import Link from "next/link";
import Image from "next/image";
import Section from "./Section";
import { Decode, Print } from "./Text";
import { beliefs, person, spec, work } from "@/content/site";

export function Spec() {
  return (
    <Section id="spec" hand="reads like a hardware label, not a ticker">
      <h2 id="spec-title" className="sr-only">Spec sheet</h2>
      <dl className="spec" data-note="Replaces the marquee: a static device label. Marquees are a template tell.">
        {spec.map((r) => (
          <div key={r.k}>
            <dt>{r.k}</dt>
            <dd><Decode text={r.v} className="" /></dd>
          </div>
        ))}
      </dl>
      <div className="spec-foot mono">
        <span>S/N VX-2021-GGN</span>
        <span>Status: accepting conversations</span>
      </div>
    </Section>
  );
}

export function Work() {
  return (
    <Section id="work" hand="case studies are being rewritten, nodes stay provisioned">
      <div className="sec-head">
        <Print id="work-title" className="h2">Selected <em>work</em></Print>
        <Decode text="03 nodes · provisioning" />
      </div>
      <div className="work-list">
        {work.map((w) => (
          <Link key={w.slug} href={`/work/${w.slug}`} className="wcard" style={{ ["--tint" as string]: w.tint }}>
            <span className="idx">{w.n}/{String(work.length).padStart(2, "0")}</span>
            <div>
              <span className="tag"><i aria-hidden="true" />PROVISIONING</span>
              <h3 className="h3">{w.title}</h3>
              <p className="domain">{w.domain}</p>
              <span className="go ulink">Case study in progress <span aria-hidden="true">→</span></span>
            </div>
            <figure>
              <Image src={w.cover} alt={w.alt} fill sizes="(max-width: 900px) 100vw, 40vw" unoptimized={w.cover.endsWith(".svg")} />
              <figcaption className="pix">N-{w.n}</figcaption>
            </figure>
          </Link>
        ))}
      </div>
    </Section>
  );
}

export function Beliefs() {
  return (
    <Section id="beliefs" hand="DRAFT · these must be my real opinions">
      <div className="sec-head">
        <Print id="beliefs-title" className="h2">Active <em>alerts</em></Print>
        <Decode text={`${beliefs.length} open · 0 resolved`} />
      </div>
      <div className="alerts">
        {beliefs.map((b) => (
          <article key={b.text} className={`alert ${b.level}`}>
            <span className="lvl">{b.tag}</span>
            <p>{b.text}</p>
          </article>
        ))}
      </div>
      <p className="draft-note mono">Draft examples: Vivek&apos;s own opinions go here before launch.</p>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div aria-hidden="true" />
      <div className="inner mono">
        <span>Crafted in {person.city} · Designed in Figma · Built with React · Powered by coffee and Claude</span>
        <span>{person.version} · updated {person.updated} · press D for designer mode</span>
      </div>
    </footer>
  );
}
