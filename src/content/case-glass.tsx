import type { ReactNode } from "react";

// ───────────────────────────────────────────────────────────────
//  CASE STUDY 03 · iOS glass migration — ALL THE COPY.
//
//  The story is NOT the plugin (anyone can build one with AI now).
//  The story is what the plugin got wrong, and the design rules that came out of it.
//  RULE: plain words, short lines. Every number comes from the plugin's own
//  reports or is measured from the real screens (WCAG formula). Nothing invented.
// ───────────────────────────────────────────────────────────────

const IMG = "/work/glass";

export const meta = {
  kicker: "Case study 03 · iOS · Design systems · 2026",
  title: <>Moving 150+ app screens <em>to Apple&apos;s new glass design.</em></>,
  sub: "Apple gave iPhone apps a see-through glass look. Our app had 150+ flat screens. I built a Figma tool to move them, and its mistakes showed me where glass belongs.",
  facts: [
    ["Role", "Product Designer: the migration and the tool"],
    ["Scope", "150+ iPhone screens, about 3 weeks"],
    ["Result", "~1 week of work → ~5 min a screen"],
    ["Built with", "Figma, Figma plugin API, Claude"],
    ["Status", "Approved by the team"],
  ] as [string, ReactNode][],
};

// ── 01 · The ask ──
export const ask = {
  title: <>Move every screen to the new look, <em>without breaking any.</em></>,
  statement: "150+ flat screens. Apple's glass isn't a colour. It's three layers working together.",
  layers: [
    { k: "Blur", d: "Softens whatever sits behind." },
    { k: "See-through white", d: "Lets the colour behind show through." },
    { k: "Thin edge", d: "A light line, so the shape still reads." },
  ],
  hard: [
    { k: "Hundreds of layers", d: "on every screen." },
    { k: "Named “Frame 488267”", d: "so searching by name was useless." },
    { k: "Different amounts", d: "for a nav bar, a card and a button." },
  ],
};

// ── 02 · The tool ──
export const tool = {
  title: <>The tool took days. <em>That part is easy now.</em></>,
  lede: "Built with Claude in a few days. Select a screen, press once. It finds every nav bar, card and button, and adds the right glass.",
  shot: { src: `${IMG}/plugin-run.webp`, w: 1400, h: 914, alt: "The plugin after a batch run on a device card. Its report reads: 28 layers, 1 nav bar, 2 cards, 6 buttons, 19 skipped." },
  presetsTitle: "More to read, less see-through.",
  presets: [
    { k: "Nav bar", sample: "‹  Infrastructure", blur: 40, fill: 12, stroke: 20, d: "Little to read." },
    { k: "Card", sample: "Online  118", blur: 30, fill: 16, stroke: 25, d: "Holds data." },
    { k: "Button", sample: "Add venue", blur: 24, fill: 20, stroke: 30, d: "Must be tapped." },
  ],
  honest: "Anyone can build this with AI now. What it taught me mattered more.",
};

// ── 03 · What the tool got wrong ──
export type Img = { src: string; w: number; h: number; alt: string };

export const mistakes = {
  title: <>Three mistakes. <em>Three rules.</em></>,
  lede: "Each mistake showed me a design decision the tool couldn't make.",
  fill: {
    what: "A blue button turned white.",
    d: "The glass replaced its colour instead of sitting on top.",
    rule: "Glass goes on top of colour. It never replaces it.",
  },
  size: {
    what: "One screen came back with 27 nav bars.",
    d: "A screen has one. It judged by size, so icons became buttons: 86 of them.",
    before: "Scanned 136 layer(s) — 27 nav bar, 11 card, 86 button, 12 skipped.",
    mid: "I made it ignore anything under 40 px. Still 12 nav bars.",
    after: "Scanned 181 layer(s) — 12 nav bar, 21 card, 13 button, 135 skipped.",
    rule: "Size can't tell you what something is. A designer has to.",
    fix: "Now it skips what it isn't sure about. I finish those by hand.",
  },
  white: {
    what: "On white, the glass disappeared.",
    d: "Glass is see-through white. On a white panel, it disappears.",
    rule: "Glass needs something behind it.",
    fix: "So I started with screens that had colour behind.",
    a: { src: `${IMG}/on-white.webp`, w: 900, h: 643, alt: "Device card with glass on a white panel. The glass can't be seen." } as Img,
    b: { src: `${IMG}/on-blue.webp`, w: 900, h: 643, alt: "The same card on a light blue panel. Now the glass shows." } as Img,
  },
  later: {
    k: "And one I found later",
    what: "Status colours got paler, and harder to read.",
    d: "White text on the status cards already failed the 4.5:1 contrast minimum. Glass made it worse.",
    rule: "Check contrast after every change, not only at the end.",
    img: { src: `${IMG}/status-ba.webp`, w: 1600, h: 408, alt: "Status cards before (solid green and red) and after glass (paler green and red)." } as Img,
  },
};

// ── 04 · Where glass belongs ──
export const place = {
  title: <>Content stays solid. <em>Controls float in glass.</em></>,
  lede: "I tested it on our real screens.",
  real: [
    {
      k: "Glass on every card", ok: false,
      d: "On white cards, glass changed almost nothing.",
      a: { src: `${IMG}/home-flat.webp`, w: 390, h: 858, alt: "Home screen, flat." } as Img,
      b: { src: `${IMG}/home-glass.webp`, w: 390, h: 858, alt: "Home screen with glass on every card. It looks almost the same." } as Img,
    },
    {
      k: "Glass on a sheet that floats", ok: true,
      d: "The picker floats over the app. In glass, it reads as a layer on top.",
      a: { src: `${IMG}/sheet-flat.webp`, w: 390, h: 824, alt: "Hierarchy picker, flat." } as Img,
      b: { src: `${IMG}/sheet-glass.webp`, w: 390, h: 824, alt: "Hierarchy picker in glass, over the wallpaper." } as Img,
    },
  ],
  mineTitle: "How I'd take it further.",
  mine: [
    { k: "Home", d: "Solid cards. Floating bars. The list scrolls under." },
    { k: "Venue", d: "The plan fills the screen. Tabs and tasks float above it." },
    { k: "Add venue", d: "Type an address. The pin drops. The form rises." },
    { k: "Alarms", d: "New alarms slide in. Only the filter floats." },
  ],
};

// ── 05 · Try it ──
export const lab = {
  title: <>Find where glass <em>stops working.</em></>,
  lede: "Pick a background. Move the sliders. Get all three checks green.",
};

// ── 06 · The result ──
export const result = {
  title: <>One click per screen. <em>A person for the rest.</em></>,
  time: {
    before: { n: "~1 week", l: "By hand, for the whole app." },
    after: { n: "~5 min", l: "Per screen: one click, one check." },
  },
  counted: [
    { n: "150+", l: "screens moved to glass" },
    { n: "1", l: "click per screen" },
    { n: "135 of 181", l: "layers left alone when the tool wasn't sure" },
  ],
  beyond: {
    k: "Beyond the tool",
    rows: [
      { k: "Design system", d: "Presets became shared library styles." },
      { k: "Developer notes", d: "Values for each part, plus the rules." },
      { k: "Team review", d: "Walked the team through every screen." },
    ],
  },
};

// ── 07 · What I learned ──
export const learnings = [
  { k: "The tool is the easy part now.", d: "AI writes the code. Knowing when it's wrong is the design work." },
  { k: "A tool's mistakes are research.", d: "Every wrong answer became a rule." },
  { k: "Skipping beats guessing.", d: "“Not sure” is easier to trust than a wrong guess." },
];
export const lastLine = "Next time, I'd start with where glass belongs, not how it looks.";
