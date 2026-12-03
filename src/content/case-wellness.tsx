import type { ReactNode } from "react";

// ───────────────────────────────────────────────────────────────
//  CASE STUDY 04 · Digital wellness (REVIV India) — ALL THE COPY.
//
//  The story: a trusted global brand, unknown in India. People visited and left.
//  I followed one visitor from "curious" to "booked" and removed what stopped them.
//  The big call: book in a chat people already use, not a form.
//  RULES: plain words, short lines, no invented numbers or quotes.
// ───────────────────────────────────────────────────────────────

const IMG = "/work/wellness";
export type Img = { src: string; w: number; h: number; alt: string };

export const meta = {
  kicker: "Case study 04 · Healthcare · Web + WhatsApp · 2024",
  title: <>From first visit to booked, <em>in one chat.</em></>,
  sub: "A global IV-therapy brand opened its first clinic in India. People visited the site and left. I redesigned it, and moved booking into WhatsApp, where people already book everything.",
  facts: [
    ["Role", "Solo product designer"],
    ["Client", "REVIV India"],
    ["Time", "Dec 2023 – Feb 2024"],
    ["Scope", "Website + WhatsApp booking"],
    ["Status", "Launched"],
  ] as [string, ReactNode][],
};

// ── 01 · The problem ──
export const problem = {
  title: <>People came. <em>Very few booked.</em></>,
  lede: "The brand was trusted worldwide, but new in India. The old site made a first-time visitor do all the work.",
  blocks: [
    { k: "Hard to find", d: "Treatments were sorted the way the company thinks, not the way people search." },
    { k: "Hard to trust", d: "No prices, no reviews, no doctors on the page. Everything sat behind a form." },
    { k: "Hard to book", d: "No booking button. A long form, and an account, before you could even see a time." },
  ],
};

// ── 02 · Following one visitor ──
export const journey = {
  title: <>I followed one visitor, <em>step by step.</em></>,
  lede: "At every step of the old site, I asked one question: what stops this person from booking right now?",
  stages: [
    { k: "Find", q: "Do they have something for me?", before: "A list sorted by internal category", after: "Grouped by what you want: IV therapy, boosters, at home, packages" },
    { k: "Understand", q: "What is it, and how much?", before: "Clinical words. Price in a PDF, behind a form", after: "Plain words, and the price on the page" },
    { k: "Trust", q: "Can I trust this?", before: "No reviews, no doctors, no proof", after: "Doctors, client stories and press, right on the page" },
    { k: "Book", q: "When can I come?", before: "Account, long form, wait for a call", after: "One tap opens a chat with real times" },
  ],
};

// ── 03 · The big decision ──
export const decision = {
  title: <>Book in a chat, <em>not a form.</em></>,
  lede: "The obvious fix was a better booking form. I asked a different question: where do people in India already book things?",
  options: [
    { k: "A shorter form on the site", ok: false, d: "Still asks a stranger for personal details before showing them anything." },
    { k: "A form, then a call back", ok: false, d: "Turns a quick yes into a wait. Interest fades." },
    { k: "A guided chat in WhatsApp", ok: true, d: "Already on every phone. No account, no new app, no form." },
  ],
  gaveUp: { k: "What it cost", d: "A chat can turn messy. So it runs on buttons, not typing. Every answer is one tap, and every booking ends in the same clean shape." },
  before: ["Find the treatment", "Create an account", "Fill a long form", "Wait for a call", "Agree a time"],
  after: ["Tap the WhatsApp button", "Pick the care you want", "Pick a doctor and time", "Confirm"],
};

// ── 04 · Designing the chat ──
export const chat = {
  title: <>Four screens. <em>Every answer is one tap.</em></>,
  lede: "Try it. This is the real flow, rebuilt so you can tap through it.",
  screens: [
    { src: `${IMG}/chat-1.webp`, w: 700, h: 894, k: "Four choices, not a menu", d: "Book, check a booking, talk to someone, or learn more. Nothing else." },
    { src: `${IMG}/chat-2.webp`, w: 700, h: 903, k: "Meet your doctor first", d: "A real name, photo, years and rating, before you pick a time." },
    { src: `${IMG}/chat-3.webp`, w: 700, h: 901, k: "Only real times", d: "Today and tomorrow, free slots only. Then confirm or change. No dead ends." },
    { src: `${IMG}/chat-4.webp`, w: 700, h: 910, k: "Done, and remembered", d: "Join link, add to calendar, and a reminder before the visit." },
  ],
};

// ── 05 · The website around it ──
export const site = {
  title: <>The website&apos;s job: <em>answer, then hand over.</em></>,
  lede: "Every page answers the visitor's next question, and the WhatsApp button is always one tap away.",
  landing: { src: `${IMG}/landing.webp`, w: 1200, h: 4287, alt: "The new home page, top to bottom." },
  pagesTitle: "The full pages",
  pages: [
    { k: "Home", img: { src: `${IMG}/landing.webp`, w: 1200, h: 4287, alt: "The new home page, top to bottom." } as Img },
    { k: "Treatment: Hydromax", img: { src: `${IMG}/treatment.webp`, w: 1200, h: 3569, alt: "The Hydromax treatment page, top to bottom." } as Img },
  ],
  moves: [
    { k: "People first, not a price list", d: "The home page opens with a real moment in the clinic and one plain line, instead of a list of treatments.", img: { src: `${IMG}/hero.webp`, w: 1200, h: 670, alt: "Home page hero: a patient and a nurse in the clinic, with the line “Witness the future of wellness in India”." } as Img },
    { k: "Grouped by what people want", d: "IV therapy, booster shots, genetics, at home. The way people search, not the way the company is organised.", img: { src: `${IMG}/essentials.webp`, w: 1200, h: 700, alt: "“Our wellness essentials”: IV therapy, booster shots and genetics, each with a photo." } as Img },
    { k: "The price, on the page", d: "₹9,900, right next to the treatment. No PDF, no form to see it.", img: { src: `${IMG}/price.webp`, w: 1200, h: 620, alt: "Hydromax treatment page with the price ₹9,900 and a Book appointment button." } as Img },
    { k: "Proof next to the claim", d: "What it helps with, and a doctor's own words, right where you decide.", img: { src: `${IMG}/proof.webp`, w: 1200, h: 800, alt: "What Hydromax helps with, and a quote from the head of life science." } as Img },
  ],
  brand: "I kept the global brand as it was: its blue, its type, its thin icons. I only added what booking needed: the button, the price block and the chat.",
};

// ── 06 · The result ──
export const result = {
  title: <>Launched, <em>and booked in chat.</em></>,
  rows: [
    { n: "5 taps", l: "from “Hi” to a confirmed booking" },
    { n: "1 tap", l: "from any page to the booking chat" },
    { n: "0", l: "forms to fill, and no account to make" },
  ],
  lines: [
    "WhatsApp became one of the main ways people booked, next to the website.",
    "The India site now looks and works like the global one, so a trusted name finally felt trusted here too.",
  ],
};

// ── 07 · What I learned ──
export const learnings = [
  { k: "Meet people where they already are.", d: "The best booking screen was one people already had on their phone." },
  { k: "Give before you ask.", d: "Show the price, the doctor and the proof first. Then ask for a booking." },
  { k: "Guide the chat.", d: "Buttons kept a friendly chat as tidy as a form." },
];
export const lastLine = "The question that changed the project wasn't “how do we fix the form?” It was “why a form at all?”";
