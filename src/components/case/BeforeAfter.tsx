import type { Img } from "@/content/case-control-tower";
import t from "./Tower.module.css";

/** Big screens. If there's a "before", it comes first, then the "after" below it. */
export default function BeforeAfter({ before, after }: { before?: Img; after: Img }) {
  const items = before ? [{ img: before, tag: "Before", bad: true }, { img: after, tag: "After", bad: false }] : [{ img: after, tag: "", bad: false }];
  return (
    <div className={t.ba}>
      {items.map(({ img, tag, bad }) => (
        <figure key={img.src} className={t.baItem}>
          {tag && <span className={bad ? t.baTagBad : t.baTag}>{tag}</span>}
          <div className={t.baFrame}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.src} width={img.w} height={img.h} alt={img.alt} loading="lazy" decoding="async" />
          </div>
          <figcaption className={t.baCap}>{img.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}
