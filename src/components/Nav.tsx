"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { links } from "@/content/site";
import { toggleDesignerMode, useDesignerMode } from "./DesignerMode";

export function useISTClock() {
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

export default function Nav() {
  const dm = useDesignerMode();
  const time = useISTClock();
  return (
    <header className="nav" data-note="Nav: blur 40 from my Liquid Glass plugin's Nav preset. Glass only here and in the Lab." data-note-pos="below">
      <Link className="logo" href="/#top" aria-label="Vivek, home">
        vivek<span>/ux</span>
      </Link>
      <div className="status pix" aria-label={`Online. Local time in Gurgaon ${time} IST`}>
        <span className="dot blink" aria-hidden="true" />
        <span aria-hidden="true">online</span>
        <span className="clock" aria-hidden="true">· IST {time}</span>
      </div>
      <nav aria-label="Primary">
        <ul>
          <li><Link href="/#work">Work</Link></li>
          <li className="hide-sm"><Link href="/#snapshot">About</Link></li>
          <li><Link href="/#contact">Contact</Link></li>
          <li>
            <button className="dm-btn" type="button" aria-pressed={dm} aria-label="Designer mode" onClick={toggleDesignerMode} title="Show the grid and the reasons behind the design (press D)">
              <span className="hide-sm" aria-hidden="true">Designer mode</span>
              <kbd aria-hidden="true">D</kbd>
            </button>
          </li>
          <li className="hide-sm"><a href={links.resume}>Resume ↗</a></li>
        </ul>
      </nav>
    </header>
  );
}
