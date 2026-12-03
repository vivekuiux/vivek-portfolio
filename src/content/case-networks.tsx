import type { ReactNode } from "react";
import type { SketchId } from "@/components/case/Sketches";

// ───────────────────────────────────────────────────────────────
//  CASE STUDY 01 · Visualizing Enterprise Networks — ALL THE COPY.
//
//  Plain words on purpose: "main switch" and "floor switch", never
//  MDF / IDF; "WiFi point", never AP. Keep every line short.
// ───────────────────────────────────────────────────────────────

export const meta = {
  kicker: "Case study 01 · Enterprise SaaS · Web",
  title: <>Visualizing enterprise <em>networks.</em></>,
  sub: "A platform that lets IT teams see, connect and monitor every WiFi point and switch in a building, from one map.",
  facts: [
    ["Role", "UX Designer · owned the full platform experience"],
    ["Team", "Me, a PM and 7–8 engineers"],
    ["Timeline", "Sep – Nov 2025"],
    ["Users", "Network engineers & IT admins"],
    ["Client", "A large telecom provider"],
  ] as [string, ReactNode][],
};

export const impact = [
  { from: "4 min", to: "25 s", l: "to find which switch a WiFi point is plugged into" },
  { from: "1 day", to: "1 hr", l: "to check an install against its plan" },
  { from: "4 tools", to: "1", l: "from planning to monitoring" },
];

// how the numbers above were measured
export const measured = "Timed by the client's customer representative: the old way (PDFs, Word docs and their legacy tool) against the new platform.";

// what happened after launch
export const outcomes = [
  { big: "Every site", l: "The managed service provider (MSP) runs all of its customers' sites on it." },
  { big: "Sales", l: "It's now part of how the team wins and converts new customers." },
];

// what the numbers add up to (simple maths on the numbers above)
export const addsUp = [
  { big: "≈ 6 hrs", l: "saved tracing every device on a 100-device site", how: "100 devices × (4 min − 25 s)" },
  { big: "7 hrs", l: "handed back on every install check", how: "an 8-hour day → 1 hour" },
  { big: "0", l: "copies between spreadsheets, PDFs and dashboards", how: "4 tools → 1 workspace" },
];

export const problem = {
  question: <>How do you look after every WiFi point in a building <em>you can&apos;t see all at once?</em></>,
  facts: [
    "Dozens of WiFi points on every floor",
    "Each one checked by hand, on site",
    "Results written up in PDF and Word",
    "Approved by the head, days later",
  ],
};

export const before = [
  { k: "Walk", d: "to every device, floor by floor" },
  { k: "Check", d: "each one by hand" },
  { k: "Write", d: "it up in a PDF or Word doc" },
  { k: "Send", d: "to the head for approval" },
  { k: "Wait", d: "then start again" },
];
export const legacy = {
  src: "/work/networks/legacy-tool.webp", w: 1600, h: 596,
  alt: "The legacy inventory tool: a dense table with one row per port and more than twenty columns (blurred to protect client data)",
  cap: "The tool they had: one row per port, twenty-plus columns, and no picture of how anything connects.",
};
export const pains = ["Slow", "Out of date the day it's written", "No shared picture of the network"];

export const research = {
  intro: <>I talked to the CTO of the business, who knew where it was headed, to the client&apos;s customer representative, and to the network engineers and IT admins who do the work every day.</>,
  insights: [
    { heard: "They don't trust a map they haven't checked.", so: "Every device shows checked or unchecked, everywhere." },
    { heard: "Every review starts with: what changed?", so: "Saved versions of the network, compared on the map." },
    { heard: "Technicians think in racks. Engineers think in cables.", so: "Two views of the same devices, one switch apart." },
    { heard: "An alert is useless until you know where it is.", so: "Monitoring lives on the map, not in another tool." },
  ],
};

export const reframe = {
  brief: "Build a network map.",
  real: "Give IT teams one source of truth, from the first plan to everyday monitoring.",
  stages: [
    { k: "Plan", d: "the site and its floors" },
    { k: "Set up", d: "place every device" },
    { k: "Check", d: "compare with the plan" },
    { k: "Monitor", d: "watch it live" },
  ],
};

export type Note = { x: number; y: number; t: string };
export type Chapter = {
  id: string;
  n: string;
  name: string;
  question: string;
  options: { t: string; chosen?: boolean; why?: string; sketch: SketchId }[];
  tradeoff: ReactNode;
  body: ReactNode;
  made: string; // what the decision made possible
  first?: { src: string; w: number; h: number; alt: string; title: string; why: ReactNode }; // a real rejected version
  shot?: { src: string; w: number; h: number; alt: string; notes: Note[] };
};

export const chapters: Chapter[] = [
  {
    id: "overview",
    made: "Admins understand a site before they change anything.",
    n: "01",
    name: "Start with the whole site",
    question: "Where should an admin land when they open a site?",
    options: [
      { t: "Straight into the map", why: "You edit before you know what's there." , sketch: "d1-map" },
      { t: "A dashboard of charts", why: "Numbers without a place." , sketch: "d1-dash" },
      { t: "A site overview", chosen: true, why: "What's installed, what's unchecked, and where." , sketch: "d1-overview" },
    ],
    tradeoff: "One more click before editing.",
    body: <>The first question is always <em>&ldquo;what state is this site in?&rdquo;</em> The overview answers it on one screen.</>,
    shot: {
      src: "/work/networks/overview.webp", w: 1600, h: 935, alt: "Site overview: devices, saved versions, notes, photos and the floor plan",
      notes: [
        { x: 36, y: 30, t: "Counts show what's still unchecked, not just totals." },
        { x: 56, y: 36, t: "Saved versions: draft plan, final plan, install day." },
        { x: 31, y: 19, t: "The site's stage, right at the top." },
        { x: 72.5, y: 90, t: "Checked 20 · Unchecked 11, on the floor plan itself." },
      ],
    },
  },
  {
    id: "floorplan",
    made: "The plan only ever shows devices that really exist.",
    first: {
      src: "/work/networks/v1-floorplan.webp", w: 1600, h: 813, alt: "First version of the floor plan editor: a catalogue of device models above a list of unplaced devices",
      title: "Two lists: a catalogue of models, and the real devices",
      why: <>The first version offered two ways to add a WiFi point: pick a model from a catalogue, or place a real, discovered device. People placed models, so the plan filled with devices that didn&apos;t exist yet, and the counts stopped matching reality. The final version keeps one list of real devices.</>,
    },
    n: "02",
    name: "Put every device where it really is",
    question: "How do 30+ devices get onto a floor plan without mistakes?",
    options: [
      { t: "Drag icons from a palette", why: "Easy to add devices that don't exist." , sketch: "d2-palette" },
      { t: "Import a spreadsheet", why: "Fast, but positions are guesses." , sketch: "d2-sheet" },
      { t: "A list of real devices to place", chosen: true, why: "Drag each discovered device onto the plan." , sketch: "d2-list" },
    ],
    tradeoff: "Less freedom to sketch, so planned devices can still be added as placeholders.",
    body: <>The list empties as you work, so progress is built in.</>,
    shot: {
      src: "/work/networks/floorplan.webp", w: 1600, h: 798, alt: "Floor plan editor with a list of devices still to place",
      notes: [
        { x: 15, y: 16.7, t: "\"13 still to place\": the count is the progress bar." },
        { x: 21.8, y: 35, t: "Real devices, with live status." },
        { x: 16.5, y: 92.6, t: "Planned devices can still be added." },
        { x: 76, y: 97.6, t: "Checked and unchecked, on the drawing." },
      ],
    },
  },
  {
    id: "topology",
    made: "Every device stays where people remember it.",
    first: {
      src: "/work/networks/v1-topology.webp", w: 1600, h: 1523, alt: "First version of the map: around sixty WiFi points fanned out from a single switch",
      title: "Every device fanned out from one switch",
      why: <>It looked clear with ten devices. At sixty, it became a fan of lines no one could trace, labels collided, and the other switches were pushed into a corner. The final map reads left to right, and each branch folds away.</>,
    },
    n: "03",
    name: "A map that stays still",
    question: "How do you show hundreds of connections so people can still read them?",
    options: [
      { t: "An auto-arranged web", why: "Rearranges itself every time something changes." , sketch: "d3-web" },
      { t: "A grid of devices", why: "Hides who's connected to whom." , sketch: "d3-grid" },
      { t: "A tree: main switch → floor switches → devices", chosen: true, why: "Matches how the cables actually run." , sketch: "d3-tree" },
    ],
    tradeoff: "Less organic. Big branches fold away to keep large sites readable.",
    body: <>People find devices by memory. A web that rearranges itself wipes that memory every time something changes. The CTO first wanted the web, because it demos well. I made the case for the tree: it matches how admins remember their network.</>,
    shot: {
      src: "/work/networks/topology.webp", w: 1600, h: 1570, alt: "The network as a tree: main switch, floor switches and their devices",
      notes: [
        { x: 6, y: 50.5, t: "One root: the main switch." },
        { x: 28, y: 24, t: "Each floor switch folds away with one click." },
        { x: 34, y: 17.8, t: "Every line says which port it uses." },
        { x: 66, y: 99, t: "Green = checked, yellow = unchecked." },
      ],
    },
  },
  {
    id: "snapshot",
    made: "The PDF trail became one searchable record.",
    n: "04",
    name: "From paperwork to a record",
    question: "Between the plan and the install, what changed, and who changed it?",
    options: [
      { t: "Two maps side by side", why: "Your eyes jump back and forth." , sketch: "d4-side" },
      { t: "A text log", why: "Says what, not where." , sketch: "d4-log" },
      { t: "Changes drawn on one map, plus a list", chosen: true, why: "See it in place, read why." , sketch: "d4-overlay" },
    ],
    tradeoff: <>Two versions at a time. Drawing changes on the map was the hardest part to build, and it took the most discussion with my PM and engineers to work out how.</>,
    body: <>This replaced the trail of PDFs. Every change records who made it, when and why. Sign-off can still happen outside, but the evidence now lives in one place.</>,
    shot: {
      src: "/work/networks/snapshot.webp", w: 1600, h: 1112, alt: "Two saved versions compared, with changes drawn on the map and listed on the right",
      notes: [
        { x: 67.6, y: 9.4, t: "Pick any two saved versions." },
        { x: 31, y: 33, t: "Changed connections light up: green added, red removed." },
        { x: 77, y: 18.4, t: "Grouped: changed, added, removed." },
        { x: 90, y: 92.6, t: "Who, when, and why. No PDF needed." },
      ],
    },
  },
  {
    id: "physical",
    made: "Engineers and technicians talk about the same switch.",
    n: "05",
    name: "From screen to server room",
    question: "A technician stands in front of a rack. How do they match it to the map?",
    options: [
      { t: "Show the map on site", why: "Lines and ports don't look like a rack." , sketch: "d5-map" },
      { t: "A rack table + labelled room photos", chosen: true, why: "The same devices, in the shape they're looking at." , sketch: "d5-rack" },
    ],
    tradeoff: "Photos age, so each one shows its upload date.",
    body: <>Engineers think in connections. Technicians think in shelves and cables. One switch flips between them.</>,
    shot: {
      src: "/work/networks/physical.webp", w: 1600, h: 859, alt: "Rack table and an annotated photo of the server room",
      notes: [
        { x: 83, y: 5.2, t: "Map ↔ rack: one switch." },
        { x: 12, y: 15.8, t: "The rack as a simple table." },
        { x: 61, y: 15.8, t: "Labels pinned on the real photo." },
        { x: 82, y: 94, t: "Upload date on every photo." },
      ],
    },
  },
  {
    id: "live",
    made: "An alert arrives with its place already attached.",
    n: "06",
    name: "The map comes alive",
    question: "Should monitoring live in a separate dashboard?",
    options: [
      { t: "A separate dashboard", why: "Another tool, another mental map." , sketch: "d6-separate" },
      { t: "Health on the same map", chosen: true, why: "An alert shows on the device it belongs to." , sketch: "d6-same" },
    ],
    tradeoff: "31 alerts can't turn the map red, so colour stays for device status and alerts are small badges.",
    body: <>Four numbers on top, the map below, every detail one hover away.</>,
    shot: {
      src: "/work/networks/live.webp", w: 1600, h: 1099, alt: "Live map with key numbers, alert badges and a device detail card",
      notes: [
        { x: 49.6, y: 4.6, t: "The four numbers an admin checks first." },
        { x: 22.5, y: 27.5, t: "Alerts as small badges." },
        { x: 34, y: 63.5, t: "Hover for everything about one device." },
        { x: 87, y: 21.7, t: "Show wired devices only when needed." },
      ],
    },
  },
];

export const edges: { k: string; what: string; how: string; icon: string }[] = [
  { k: "Huge sites", what: "Sixty devices hang off one switch.", how: "Branches fold away. Search and filters (all, switches, WiFi points) find any device.", icon: "M4 12h4 M8 12l5-6 M8 12l5 0 M8 12l5 6 M13 6h3 M13 12h3 M13 18h3 M18 5v2 M18 11v2 M18 17v2" },
  { k: "A device goes offline", what: "It stops answering.", how: "It stays on the map, marked Offline. Nothing silently disappears.", icon: "M5 12a7 7 0 0 1 14 0 M8.5 15a4 4 0 0 1 7 0 M12 18v.01 M4 4l16 16" },
  { k: "Planned, not installed", what: "The hardware hasn't arrived yet.", how: "It's a placeholder (a \"Shell\") until the real device turns up.", icon: "M6 6h12v12H6z M6 6l12 12" },
  { k: "Installed, not planned", what: "A device appears that nobody drew.", how: "It waits in the \"still to place\" list until someone puts it on the plan.", icon: "M4 7h10 M4 12h10 M4 17h6 M17 14v6 M14 17h6" },
  { k: "Map and reality disagree", what: "The plan says one thing, the site another.", how: "The device stays unchecked until someone verifies it on site.", icon: "M12 4v4 M12 16v4 M5 12h3 M16 12h3 M9 9l6 6" },
  { k: "Old photos", what: "The rack has changed since the photo.", how: "Every photo shows its upload date, and the latest one is marked.", icon: "M4 7h4l2-2h4l2 2h4v12H4z M12 10v3l2 1" },
  { k: "An alert storm", what: "31 alerts at once.", how: "Small count badges on each device. Colour stays reserved for status.", icon: "M12 4l9 16H3z M12 10v4 M12 17v.01" },
  { k: "Colour-blind users", what: "Green and red look alike.", how: "Every state is also written out: Verified, Unverified, Offline.", icon: "M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6z M12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6" },
];

export const deviceTypes = ["Core switch", "Floor switch", "WiFi point", "Router", "Firewall", "Server", "Camera", "Printer", "TV / Display", "Desktop", "Smart device"];
export const states = [
  { k: "Online", c: "#22C55E", d: "Working normally." },
  { k: "Offline", c: "#EF4444", d: "Not responding." },
  { k: "Warning", c: "#F59E0B", d: "Working, but something needs a look." },
  { k: "Planning", c: "#1C6BD6", d: "On the plan, not installed yet." },
  { k: "Disabled", c: "#9CA3AF", d: "Turned off on purpose." },
  { k: "Verified", c: "#14B8A6", d: "Checked against the real network." },
  { k: "Maintenance", c: "#8B5CF6", d: "Being updated or replaced." },
  { k: "Provisioning", c: "#F97316", d: "Setting itself up." },
];

