import type { ReactNode } from "react";
import { sections } from "@/content/site";

/** Technical-manual section: § number + handwritten note in the margin, content to the right. */
export default function Section({ id, hand, children }: { id: string; hand?: string; children: ReactNode }) {
  const s = sections.find((x) => x.id === id)!;
  return (
    <section className="sec" id={id} data-section={id} aria-labelledby={`${id}-title`}>
      <div className="marg">
        <span className="num pix">
          <b>§{s.n}</b>
          <span>{s.label}</span>
        </span>
        {hand && <p className="hand" aria-hidden="true">{hand}</p>}
      </div>
      <div className="body">{children}</div>
    </section>
  );
}
