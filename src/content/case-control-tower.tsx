import type { ReactNode } from "react";

// ───────────────────────────────────────────────────────────────
//  CASE STUDY 02 · AI + IoT control tower — ALL THE COPY.
//
//  Focus: understanding the PRODUCT and HOW I THINK. Big screens, little text.
//  Other industries (factory, parking) are secondary: one line only.
//  RULE: plain words, short lines. Product + client never named.
// ───────────────────────────────────────────────────────────────

const IMG = "/work/control-tower";

export const meta = {
  kicker: "Case study 02 · AI + IoT · Web · Live",
  title: <>Cameras that see trouble. <em>Poles that respond.</em></>,
  sub: "Street poles with cameras, speakers and lights. AI watches the cameras, and the poles react on their own. I designed how people set it up and watch over it.",
  facts: [
    ["Role", "Lead UX Designer: design system, workflow, feature specs"],
    ["Team", "20 engineers, 2–3 product managers"],
    ["Time", "Aug 2026 – now"],
    ["Status", "Live on a university campus"],
  ] as [string, ReactNode][],
};

// ── 01 · The challenge ──
export const problem = {
  title: <>A very technical system, <em>used by people who aren&apos;t technical.</em></>,
  statement: "Cameras, speakers, lights, networks and AI, all wired together. The people running it sit in a control room. When the AI spots trouble, they have seconds to act.",
  challenge: "My job: make it simple enough to set up alone, and clear enough to trust at night.",
};

// ── 02 · Making sense of it ──
export const understand = {
  title: <>First, I had to <em>understand it myself.</em></>,
  lede: "Before drawing a single screen, I broke the whole system into four plain steps.",
  steps: [
    { k: "See", d: "A camera or a button notices something." },
    { k: "Decide", d: "The AI on site decides if it matters." },
    { k: "Respond", d: "The pole speaks, lights up or calls." },
    { k: "Confirm", d: "A person in the control room checks it." },
  ],
  after: "Every screen I designed serves one of these steps. Pick a moment to see them work.",
};

// ── 03 · How I think: the rules I set myself ──
export const principles = {
  title: <>Four rules <em>I set myself.</em></>,
  lede: "I judged every decision against these.",
  rules: [
    { k: "Use people's words, not the hardware's", d: "\"Auto or Off\", not modes and states.", icon: "M4 6h16M4 12h10M4 18h13" },
    { k: "One pattern for every device", d: "Learn it once, use it everywhere.", icon: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" },
    { k: "Let the system act first", d: "The pole helps straight away. People confirm.", icon: "M5 12l4 4L19 6" },
    { k: "If it doesn't help, remove it", d: "Every extra option is one more thing to get wrong.", icon: "M6 6l12 12M18 6L6 18" },
  ],
};

// ── 04 · Decisions: short text, big screens ──
export type Img = { src: string; w: number; h: number; alt: string };
export type Decision = {
  id: string;
  rule: number;
  title: string;
  question: string;
  no: string[];        // what I said no to (short)
  yes: string;         // what I chose (short)
  why: string;         // one line
  after: Img;
  before?: Img;
  sketch?: boolean;    // show my flow wireframes first
};

export const decisions: Decision[] = [
  {
    id: "addalgo", rule: 2, sketch: true,
    title: "Teaching a device what to watch for",
    question: "How does someone tell a camera what to look for?",
    no: ["A separate app for each AI (we had five)"],
    yes: "One window on every device. Draw a box, add photos, or nothing.",
    why: "People think in places and faces, not settings.",
    after: { src: `${IMG}/algo-config.webp`, w: 2000, h: 1250, alt: "Drawing a box on a camera's picture to count the people inside it." },
  },
  {
    id: "rules", rule: 3,
    title: "What the pole does by itself",
    question: "When the AI spots something, should the pole act, or wait?",
    no: ["8 actions with 3 modes each", "Wait for an operator to click"],
    yes: "4 things a pole can really do, each Auto or Off.",
    why: "The pole helps the person on the street first. The control room confirms.",
    before: { src: `${IMG}/before-event-rules.webp`, w: 2000, h: 800, alt: "Before: each row hid what the pole would do." },
    after: { src: `${IMG}/event-rules-on.webp`, w: 2000, h: 800, alt: "After: every row shows four actions, each Auto or Off." },
  },
  {
    id: "map", rule: 4,
    title: "A map you read at a glance",
    question: "A pole turns red. Is it broken, or is something happening?",
    no: ["Red for alerts too", "Extra rings for every state"],
    yes: "Colour says if it works. A red ring says there's an alert.",
    why: "One colour, one meaning. Changed right after the client demo.",
    before: { src: `${IMG}/before-map.webp`, w: 2000, h: 1250, alt: "Before: red meant broken or alert." },
    after: { src: `${IMG}/map.webp`, w: 2000, h: 1250, alt: "After: colour shows if a pole works, a red ring shows an alert." },
  },
  {
    id: "alert", rule: 3,
    title: "An alert that explains itself",
    question: "What does an operator need at 2 a.m.?",
    no: ["A status label on every action"],
    yes: "What happened, what the pole already did, and which AI decided.",
    why: "No guessing whether the speaker played.",
    after: { src: `${IMG}/distress-alert.webp`, w: 2000, h: 1250, alt: "A help alert: the live camera, and a list of what the pole already did." },
  },
];

// ── 05 · How I design: prototype + Claude + design system ──
export const howIDesign = {
  title: <>I design in the real thing, <em>with Claude and the team.</em></>,
  lede: "No static mockups. I design straight into a working prototype, using our design system. Claude writes the code; I make every design call and check every screen.",
  loopNote: "Every change goes round this loop until nothing is broken, in every role.",
  rules: [
    { went: "A part got built by hand when one already existed.", rule: "Check the design system first." },
    { went: "A screen broke when the account was empty.", rule: "Design the empty state every time." },
    { went: "Decisions that live in one person's head get undone.", rule: "Write down every decision and why." },
  ],
};

// ── What "Lead" meant ──
export const led = {
  title: "What I led",
  rows: [
    { k: "The design system", d: "Designed it from the ground up: colours, type, parts and the rules for using them.", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
    { k: "The design workflow", d: "Set up how we design: a working prototype built with Claude, checked in every role.", icon: "M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5M18 3v4h-4M6 21v-4h4" },
    { k: "Feature specs", d: "Wrote the requirement document (BRD) for each feature, so engineers knew what and why.", icon: "M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7" },
    { k: "The calls", d: "Ran the calls with the client, product managers and engineers.", icon: "M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" },
  ],
};

// ── 06 · Working with people ──
export const people = {
  title: <>Working <em>with people.</em></>,
  rows: [
    { k: "With the client", d: "Showed a working prototype, listened, and changed the map within days." },
    { k: "With my manager", d: "Disagreed about extra status labels. Explained why in writing, and left the call to them." },
    { k: "With 20 engineers", d: "Every decision written down with its reason, so nobody had to guess." },
  ],
};

// ── Counted in the prototype (not timed with users) ──
export const counted = {
  note: "Counted in the prototype, not timed with users.",
  rows: [
    { from: "4", to: "0", l: "clicks to see what every type of alert makes a pole do" },
    { from: "1", to: "0", l: "clicks to tell a broken pole from one with an alert" },
    { from: "5", to: "1", l: "AI apps to keep updated" },
  ],
};

// ── 07 · The result ──
export const outcomes = [
  { big: "Live", l: "Running on a university campus." },
  { big: "On track", l: "The client's feedback after the demo." },
  { big: "Ready to grow", l: "The same screens can work for factories and parking." },
];

export const gallery = [
  { src: `${IMG}/suspect-config.webp`, h: 1250, cap: "Finding a person from 3–5 photos" },
  { src: `${IMG}/sos-config.webp`, h: 1250, cap: "The same pattern on an SOS button" },
  { src: `${IMG}/algo-pick.webp`, h: 700, cap: "Choosing what a camera watches for" },
  { src: `${IMG}/zero-state.webp`, h: 1250, cap: "Day one: an empty system that shows the first step" },
];

// ── 08 · What I learned ──
export const learnings = [
  { k: "Understand the system first", d: "I couldn't simplify what I didn't understand." },
  { k: "Design for what comes next", d: "General screens meant new places need no rebuild." },
  { k: "Removing is a decision too", d: "Most of my best changes took something away." },
];

// ── How it works: five moments ──
export type Act = "speaker" | "display" | "light" | "call";
export type Scenario = {
  id: string;
  tab: string;
  where: "pole" | "factory";
  sensor: "camera" | "sos";
  algo: string;
  verdict: string;
  level: string;
  acts: Act[];
  say?: string;
  steps: { k: string; d: string }[];
  other?: boolean;
};

export const scenarios: Scenario[] = [
  {
    id: "suspect", tab: "A wanted person walks by", where: "pole", sensor: "camera",
    algo: "Face match", verdict: "Matches the photos", level: "Medium", acts: ["speaker", "display", "call"],
    say: "AREA UNDER SECURITY WATCH",
    steps: [
      { k: "Set up", d: "Upload 3–5 photos of the person." },
      { k: "See", d: "The camera sends video to the AI." },
      { k: "Decide", d: "The AI matches the face." },
      { k: "Respond", d: "The control room and security desk get a call." },
    ],
  },
  {
    id: "distress", tab: "Someone needs help", where: "pole", sensor: "camera",
    algo: "Help signal", verdict: "Someone waving for help", level: "High", acts: ["speaker", "display", "light", "call"],
    say: "HELP IS ON THE WAY",
    steps: [
      { k: "Set up", d: "Turn it on for a camera. Nothing to fill in." },
      { k: "See", d: "The camera watches the road." },
      { k: "Decide", d: "The AI spots someone asking for help." },
      { k: "Respond", d: "The pole says help is coming, lights up, and calls the control room." },
    ],
  },
  {
    id: "sos", tab: "Someone presses SOS", where: "pole", sensor: "sos",
    algo: "SOS button", verdict: "Button pressed", level: "Emergency", acts: ["speaker", "display", "light", "call"],
    say: "SOS RECEIVED",
    steps: [
      { k: "Set up", d: "Turn it on for the pole's SOS button." },
      { k: "Press", d: "The button rings the control room." },
      { k: "Decide", d: "Always the most urgent alert." },
      { k: "Respond", d: "The pole says help is on the way and lights up." },
    ],
  },
  {
    id: "crowd", tab: "A crowd builds up", where: "pole", sensor: "camera",
    algo: "Crowd count", verdict: "23 people, limit 20", level: "Low", acts: ["speaker", "display"],
    say: "PLEASE CLEAR THE AREA",
    steps: [
      { k: "Set up", d: "Draw a box on the camera's picture. Limit: 20 people." },
      { k: "See", d: "The AI counts people inside the box." },
      { k: "Decide", d: "23 people, for more than 5 seconds." },
      { k: "Respond", d: "The pole asks people to clear the area." },
    ],
  },
];
