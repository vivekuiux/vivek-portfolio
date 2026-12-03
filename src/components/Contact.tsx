"use client";
import { useState } from "react";
import Section from "./Section";
import { Print } from "./Text";
import { useISTClock } from "./Nav";
import { links, person } from "@/content/site";

export default function Contact() {
  const time = useISTClock();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };
  return (
    <Section id="contact" hand="say hi. I read everything">
      <div className="contact">
        <Print id="contact-title" className="h1">Open a <em>connection.</em></Print>
        <p className="ping">
          $ ping vivek<br />
          <span className="ok">● host is up</span> · {person.city}, IST {time} · awaiting your packet…
        </p>
        <div className="mailrow">
          <a className="mail ulink" href={`mailto:${person.email}`}>{person.email}</a>
          <button className="key" type="button" onClick={copy} aria-live="polite">
            {copied ? "Copied ✓" : "Copy email"}
          </button>
        </div>
        <div className="ports">
          <a href={links.linkedin} target="_blank" rel="noopener"><span className="pix">PORT :443</span><span>LinkedIn</span><span aria-hidden="true">↗</span></a>
          <a href={links.behance} target="_blank" rel="noopener"><span className="pix">PORT :8080</span><span>Behance</span><span aria-hidden="true">↗</span></a>
          <a href={links.resume}><span className="pix">PORT :21</span><span>Resume</span><span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </Section>
  );
}
