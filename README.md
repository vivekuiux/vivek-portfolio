# vivekux.com — v2026

Vivek's portfolio landing page. Next.js 16 (App Router, Cache Components) + TypeScript, plain CSS.
Design decisions live in `../research/` (audit, blueprint, type/colour/layout/motion specimens).

## Run it

```bash
npm run dev
```

Open http://localhost:3000. Edits show up live.

```bash
npm run build && npm run start   # production check
```

## Where to edit things

| What | File |
|---|---|
| **All text** (bio, beliefs, process hops, diff rows, links, email) | `src/content/site.ts` |
| Colours, type, spacing, motion timings (design tokens) | top of `src/app/globals.css` |
| Hero network map (nodes, angles, labels) | `src/components/NetworkMap.tsx` |
| Placeholder case study page | `src/app/work/[slug]/page.tsx` |
| Case study cover images | `public/work/` |

Anything marked **DRAFT** in `site.ts` is placeholder copy and should be replaced with your own words.

## Still needed before launch

- [ ] Your photo (replace the "PHOTO PENDING" box in `Snapshot.tsx`)
- [ ] Your real opinions for §7 Beliefs
- [ ] One honest line per process hop (§4)
- [ ] Edits to the 2021 → 2026 diff rows and bio (§6)
- [ ] Handwriting scan for Designer Mode notes (currently Plex Serif italic in pink)
- [ ] Real case studies (currently "Provisioning" placeholders)

## Design rules (don't break these)

- Never look like an AI/template site: no gradients, glows, pills, bouncy springs, marquees or smooth-scroll hijacking.
- Glass only in the nav and the Lab.
- Geist Pixel only for short machine strings, never below 15px.
- Every animation has a reduced-motion path; real text always stays in the DOM.
- Press **D** on any page for Designer Mode.
