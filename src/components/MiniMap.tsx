"use client";
import { useEffect, useState } from "react";
import { sections } from "@/content/site";

/** The hero network, docked in the margin as navigation. Current section = green node. */
export default function MiniMap() {
  const [on, setOn] = useState(false);
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const hero = document.getElementById("top");
    const onScroll = () => setOn(!!hero && window.scrollY > hero.offsetHeight * 0.72);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const idx = sections.findIndex((s) => s.id === active);
  return (
    <nav className={`minimap${on ? " on" : ""}`} aria-label="Sections" data-note="The hero map, docked: it becomes the navigation.">
      <div className="core" aria-hidden="true"><i />vivek</div>
      <ol>
        {sections.slice(1).map((s, i) => {
          const state = s.id === active ? "active" : i + 1 < idx ? "past" : "";
          return (
            <li key={s.id} className={state}>
              <a href={`#${s.id}`} aria-current={s.id === active ? "location" : undefined}>
                <i aria-hidden="true" />
                <span>§{s.n.split(".")[0]} {s.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
