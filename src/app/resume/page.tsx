import type { Metadata } from "next";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import r from "./Resume.module.css";

// The resume as a page, matching the PDF (same font, teal and layout), with a download button.
// Keep in step with vivek-portfolio/resume/resume.html, which produces the PDF.

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  title: "Resume — Vivek Shitwal",
  description: "Vivek Shitwal, Senior UX Designer. Five years designing complex enterprise, IoT and healthcare products.",
};

const PDF = "/resume/Vivek-Shitwal-Resume.pdf";

const JOBS = [
  {
    co: "Truminds Software Systems", when: "Mar 2024 – Present", title: "Senior UX Designer", where: "Gurgaon, India",
    points: [
      <><b>Lead UX on an AI + IoT smart-city platform</b> (cameras, smart poles, on-site AI), now <b>live on a university campus</b>. Set up the design system, design workflow and feature specs (BRDs) for <b>20 engineers and 2–3 PMs</b>, and merged <b>5 separate AI apps into one setup flow</b>.</>,
      <>Redesigned an <b>enterprise network platform</b> for a large telecom provider into one live map: tracing a WiFi point to its switch fell from <b>4&nbsp;min to 25&nbsp;s</b> in user testing, install checks from <b>1 day to 1 hour</b>, and <b>4 tools became 1</b>. It now runs every customer site the provider manages.</>,
      <>Moved <b>150+ iOS screens</b> to Apple&apos;s Liquid Glass with a Figma plugin I built using Claude, cutting the work from <b>~1&nbsp;week to ~5&nbsp;min per screen</b>; its presets became shared design-system styles.</>,
    ],
  },
  {
    co: "Interactivebees Pvt Ltd", when: "Sep 2023 – Mar 2024", title: "UI/UX Designer", where: "New Delhi, India",
    points: [
      <>Sole designer on the India website of a global IV-therapy brand; moved booking from a long form into a <b>guided WhatsApp chat: 5 taps to a confirmed booking</b>, no sign-up needed.</>,
      <>Revamped a <b>multi-specialty hospital website</b>, turning its services into a clear, patient-friendly structure.</>,
    ],
  },
  {
    co: "AdvantF Private Limited", when: "Aug 2022 – Sep 2023", title: "Founding Product Designer", where: "Remote",
    points: [
      <>Joined as the <b>first designer</b>: set up the product design function and built the <b>design system from scratch</b>.</>,
      <>Owned an <b>applicant tracking system end to end</b>, from hiring workflows to UI, as the only designer on a cross-functional team.</>,
    ],
  },
  {
    co: "Mas CallNet India Pvt Ltd", when: "Jan 2022 – Jul 2022", title: "UI/UX Designer", where: "Noida, India",
    points: [
      <>Designed an <b>enterprise CRM</b> shaped around internal sales and support team workflows.</>,
      <>Built the UX for an in-house <b>learning management system</b> for employee onboarding and ongoing training.</>,
    ],
  },
];

export default function ResumePage() {
  return (
    <div className={`${r.page} ${jakarta.className}`}>
      <header className={r.bar}>
        <Link href="/" className={r.back}>← Vivek Shitwal</Link>
        <a className={r.download} href={PDF} download="Vivek-Shitwal-Resume.pdf">↓ Download PDF</a>
      </header>

      <main className={r.sheet}>
        <div className={r.head}>
          <div>
            <h1>Vivek Shitwal</h1>
            <p className={r.role}>Senior UX Designer</p>
          </div>
          <div className={r.contact}>
            <a href="mailto:viveksheetwal2000@gmail.com">viveksheetwal2000@gmail.com</a>
            <span>+91 8433 127927</span>
            <span>Portfolio: <a className={r.t} href="https://vivekux.com">vivekux.com</a></span>
          </div>
        </div>

        <h2>Executive Summary</h2>
        <p className={r.summary}>
          Senior UX Designer with 5 years designing complex enterprise, IoT and healthcare products, from first concept to live release.
          Currently lead UX on an AI + IoT platform live on a university campus, and owner of the network management platform at Truminds.
          I turn technical systems into tools people use without training, and lead the process around them: design systems, feature specs and AI-assisted prototyping.
        </p>

        <h2>Work Experience</h2>
        {JOBS.map((j) => (
          <section key={j.co} className={r.job}>
            <div className={r.row}><h3>{j.co}</h3><span className={r.when}>{j.when}</span></div>
            <div className={r.row}><p className={r.title}>{j.title}</p><span className={r.where}>{j.where}</span></div>
            <ul>{j.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
          </section>
        ))}

        <h2>Skills &amp; Education</h2>
        <div className={r.cols}>
          <div>
            <h4>UX Methods</h4>
            <ul className={r.plain}>{["Design Systems", "Data-heavy Enterprise UI", "Usability Testing", "Feature Specs (BRDs)", "Stakeholder Facilitation", "Product Design (0→1)"].map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <h4>Design Tools</h4>
            <ul className={r.plain}>{["Figma", "Figma Make", "Claude", "Gemini", "Adobe Illustrator", "Jitter"].map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <h4>Education</h4>
            <p className={r.ed}><b>DesignBoat UI/UX School</b><span>UX Certification • 2022</span></p>
            <p className={r.ed}><b>College of Technology, Pantnagar</b><span>B.Tech • 2017–2021</span></p>
          </div>
        </div>
      </main>

      <footer className={r.foot}>
        <a className={r.download} href={PDF} download="Vivek-Shitwal-Resume.pdf">↓ Download PDF</a>
        <Link href="/#work" className={r.work}>See the work →</Link>
      </footer>
    </div>
  );
}
