"use client";
import { useEffect, useState } from "react";
import { links, person } from "@/content/site";
import s from "./Footer.module.css";

// Pieces both footer options share: the copy-the-email button and the bottom bar.

export function useIST() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/** The email, big. Click copies it; a small link opens the mail app instead. */
export function Email({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(person.email); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${person.email}`; }
  };
  return (
    <div className={`${s.emailInner} ${className}`}>
      <button type="button" className={s.mailBtn} onClick={copy} aria-label={`Copy ${person.email}`}>
        {person.email}
      </button>
      <span className={s.mailMeta} aria-live="polite">
        {copied ? "Copied to clipboard." : <>Click to copy · or <a href={`mailto:${person.email}`}>open your mail app ↗</a></>}
      </span>
    </div>
  );
}

export function FooterBar() {
  const time = useIST();
  return (
    <div className={s.bar}>
      <span className={s.clock}><i className={s.live} />Gurgaon, IN — {time} IST</span>
      <nav className={s.social} aria-label="Elsewhere">
        <a href={links.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>
        <a href={links.behance} target="_blank" rel="noopener">Behance ↗</a>
        <a href={links.resume}>Résumé ↗</a>
      </nav>
      <span className={s.copy}>© 2026 Vivek Shitwal</span>
    </div>
  );
}

/** Glide back to the very top (through Lenis when it's running). */
export function toTop() {
  const l = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } | null }).__lenis;
  if (l) l.scrollTo(0, { duration: 2.4 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}
