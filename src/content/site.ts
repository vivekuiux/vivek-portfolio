// ─────────────────────────────────────────────────────────────
//  ALL SITE COPY LIVES HERE.
//  Anything marked `draft: true` or with "DRAFT" is placeholder
//  text written by Claude — replace it with your own words.
// ─────────────────────────────────────────────────────────────

export const person = {
  name: "Vivek",
  role: "Senior UX Designer",
  city: "Gurgaon",
  country: "IN",
  years: "5 yrs",
  email: "viveksheetwal2000@gmail.com",
  version: "v2026.1",
  updated: "Nov 2026",
};

export const links = {
  linkedin: "https://www.linkedin.com/in/vivek-sheetwal-10ab141b5/",
  behance: "https://www.behance.net/vivekshitwal-com",
  resume: "/resume",
};

// Page sections, in order. `n` is the § number shown in the margin.
export const sections = [
  { id: "top", n: "1.0", label: "start" },
  { id: "spec", n: "2.0", label: "spec" },
  { id: "work", n: "3.0", label: "work" },
  { id: "process", n: "4.0", label: "process" },
  { id: "lab", n: "5.0", label: "lab" },
  { id: "snapshot", n: "6.0", label: "about" },
  { id: "beliefs", n: "7.0", label: "beliefs" },
  { id: "contact", n: "8.0", label: "contact" },
] as const;

export const spec = [
  { k: "Model", v: "Vivek" },
  { k: "Role", v: "Senior UX Designer" },
  { k: "Uptime", v: "5 yrs" },
  { k: "Domains", v: "Enterprise SaaS / Healthcare / iOS" },
  { k: "Firmware", v: "Figma · plugins · Claude" },
  { k: "Location", v: "Gurgaon, IN" },
];

// Case studies are PLACEHOLDERS for now.
export const work = [
  {
    slug: "enterprise-networks",
    short: "Networks",
    n: "01",
    title: "Visualizing Enterprise Networks",
    domain: "Enterprise SaaS · Web",
    tint: "var(--plan)",
    cover: "/work/topology.jpg",
    alt: "Logical topology map of an enterprise network",
  },
  {
    slug: "digital-wellness",
    short: "Wellness",
    n: "02",
    title: "Digital Wellness Experience",
    domain: "Healthcare · Web + WhatsApp",
    tint: "#0B20B6",
    cover: "/work/reviv.jpg",
    alt: "Redesigned REVIV India landing page",
  },
  {
    slug: "ios-glass-migration",
    short: "iOS Glass",
    n: "03",
    title: "iOS Glass Migration",
    domain: "iOS · Figma plugin",
    tint: "#6D3FD0",
    cover: "/work/glass.jpg",
    alt: "Glass Style Applier Figma plugin running a batch migration",
  },
];

// DRAFT — one line per hop describing what you actually do. Replace with your own.
export const hops = [
  { name: "Empathize", ms: "2ms", text: "Sit with the people who use it. Admins, patients, whoever is actually stuck." },
  { name: "Listen", ms: "4ms", text: "Collect what they say and what they do. They're rarely the same thing." },
  { name: "Understand", ms: "9ms", text: "Map the relationships: who depends on what, where it breaks, why." },
  { name: "Simplify", ms: "3ms", text: "Remove until it hurts, then put back the one thing that was load-bearing." },
  { name: "Create", ms: "6ms", text: "Prototype the real thing, build the tool if it doesn't exist." },
  { name: "Clarity", ms: "∞", text: "Ship it, measure it, keep the trade-offs visible." },
];

// Your real Liquid Glass plugin presets.
export const glassPresets = [
  { name: "Nav bar", blur: 40, fill: 12, stroke: 20 },
  { name: "Card", blur: 30, fill: 16, stroke: 25 },
  { name: "Button", blur: 24, fill: 20, stroke: 30 },
];

// DRAFT — edit freely.
export const bio = [
  "I'm Vivek, a senior UX designer in Gurgaon.",
  "For about five years I've worked on the unglamorous, high-stakes problems: enterprise network tools, healthcare booking funnels, design-system migrations. Problems where the hard part isn't the screens, it's how everything connects.",
  "I'd rather show you the trade-off than hide it. And when a tool doesn't exist, I build it.",
];

// DRAFT — the 2021 → 2026 diff.
export const diff: { t: "add" | "mod" | "rem"; text: string; note: string }[] = [
  { t: "add", text: "Design systems that scale", note: "11 device types · 8 states" },
  { t: "add", text: "Shipping 0 → 1, end to end", note: "REVIV India" },
  { t: "add", text: "Building my own tools", note: "Figma plugin · Claude" },
  { t: "add", text: "Research that changes decisions", note: "not decks" },
  { t: "mod", text: "Curiosity: same, just louder", note: "modified" },
  { t: "mod", text: "Coffee intake", note: "trending ↗" },
  { t: "rem", text: "Designing screens before systems", note: "deprecated" },
  { t: "rem", text: "\"Make it pop\" as feedback", note: "removed" },
];

// DRAFT — examples only. These must become YOUR real opinions.
export const beliefs: { level: "warn" | "ok" | "info" | "crit"; tag: string; text: string }[] = [
  { level: "warn", tag: "WARNING", text: "If it needs a tooltip, it probably needs a redesign." },
  { level: "ok", tag: "VERIFIED", text: "The best handoff is a prototype that already works." },
  { level: "info", tag: "NOTICE", text: "Complexity doesn't disappear. Good design decides who carries it." },
  { level: "crit", tag: "CRITICAL", text: "A beautiful screen that hides the trade-off is a liability." },
];
