"use client";
import { useEffect, useRef, useState } from "react";
import w from "./Wellness.module.css";

// The real WhatsApp booking flow, rebuilt so a visitor can tap through it.
// It plays itself while on screen, until the visitor taps anything.

type Msg = { id: number; me?: boolean; text?: string; card?: "doctor" | "done" | "summary" };
type Step = "menu" | "care" | "doctor" | "time" | "confirm" | "done";

const CARE = ["IV Drip Therapy", "Mental Wellness", "Performance Boost", "Immunity & Recovery"];
const TODAY = ["4:00 PM", "5:30 PM", "7:00 PM"];
const TOMORROW = ["10:00 AM", "11:30 AM", "3:00 PM"];
let seq = 0;
const nid = () => ++seq;

const WELCOME = "Hi 👋\nWelcome to REVIV India.\nHow can we help you today?";
type Queue = { list: Omit<Msg, "id">[]; next: Step } | null;

export default function BookingChat() {
  const [msgs, setMsgs] = useState<Msg[]>(() => [{ id: nid(), text: WELCOME }]);
  const [step, setStep] = useState<Step>("menu");
  const [queue, setQueue] = useState<Queue>(null);
  const [care, setCare] = useState(CARE[0]);
  const [time, setTime] = useState("Today, 5:30 PM");
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const typing = queue !== null;

  // the bot "types" for a moment, then its reply lands
  useEffect(() => {
    if (!queue) return;
    const t = window.setTimeout(() => {
      setMsgs((m) => [...m, ...queue.list.map((x) => ({ ...x, id: nid() }))]);
      setStep(queue.next);
      setQueue(null);
    }, 750);
    return () => clearTimeout(t);
  }, [queue]);
  const bot = (list: Omit<Msg, "id">[], next: Step) => setQueue({ list, next });
  const me = (text: string) => setMsgs((m) => [...m, { id: nid(), me: true, text }]);
  const start = () => { setQueue(null); setMsgs([{ id: nid(), text: WELCOME }]); setStep("menu"); };

  // actions
  const pickMenu = (k: string) => {
    me(k);
    if (k === "Book a consultation") bot([{ text: "What type of care are you looking for?" }], "care");
    else bot([{ text: k === "View my appointment" ? "You have no upcoming appointments yet." : k === "Talk to support" ? "A care advisor will reply in a few minutes." : "REVIV has run IV therapy clinics since 2013, in 47+ countries." }, { text: "Anything else?" }], "menu");
  };
  const pickCare = (k: string) => { setCare(k); me(k); bot([{ text: "Great choice! 🙌 Here are our available doctors." }, { card: "doctor" }], "doctor"); };
  const viewTimes = () => { me("View available times"); bot([{ text: "Choose a convenient time for your appointment." }], "time"); };
  const pickTime = (day: string, t: string) => { const v = `${day}, ${t}`; setTime(v); setMsgs((m) => [...m, { id: nid(), me: true, card: "summary" }]); bot([{ text: "Please confirm your appointment." }], "confirm"); };
  const confirm = () => { me("Confirm"); bot([{ card: "done" }, { text: "We'll send you a reminder before your appointment." }], "done"); };
  const change = () => { me("Change"); bot([{ text: "No problem. Choose another time." }], "time"); };

  // visitor takes over on any tap
  const hand = () => { if (auto) setAuto(false); };

  // play itself while on screen
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !seen || typing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => {
      if (step === "menu") pickMenu("Book a consultation");
      else if (step === "care") pickCare(CARE[0]);
      else if (step === "doctor") viewTimes();
      else if (step === "time") pickTime("Today", "5:30 PM");
      else if (step === "confirm") confirm();
      else start();
    }, step === "done" ? 3800 : 1500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, seen, typing, step, msgs.length]);

  // keep the newest message in view, inside the phone only
  useEffect(() => { const b = box.current; if (b) b.scrollTo({ top: b.scrollHeight, behavior: "smooth" }); }, [msgs, typing, step]);

  return (
    <div ref={root} className={w.chatPhone} onPointerDown={hand} onKeyDown={hand}>
      <div className={w.chatHead}>
        <span className={w.back} aria-hidden="true">‹</span>
        <i className={w.logo} aria-hidden="true">REVIV</i>
        <div><b>REVIV INDIA <em aria-label="verified">✓</em></b><span>Business account</span></div>
      </div>
      <div ref={box} className={w.chatBody} aria-live="polite">
        <p className={w.day}>Today</p>
        {msgs.map((m) => (
          m.card === "doctor" ? (
            <div key={m.id} className={`${w.bubble} ${w.doc}`}>
              <div className={w.docRow}><i className={w.docPic} aria-hidden="true" /><div><b>Dr. Ananya Sharma</b><span>IV &amp; Wellness Specialist</span><span>8+ years experience</span><span className={w.stars}>★ 4.8 (120+ reviews)</span></div></div>
            </div>
          ) : m.card === "summary" ? (
            <div key={m.id} className={`${w.bubble} ${w.me} ${w.sum}`}><b>Dr. Ananya Sharma</b><span>{care}</span><span>{time}</span><span>Video consultation</span></div>
          ) : m.card === "done" ? (
            <div key={m.id} className={`${w.bubble} ${w.done}`}>
              <b>✅ Appointment confirmed!</b>
              <dl><div><dt>Doctor</dt><dd>Dr. Ananya Sharma</dd></div><div><dt>Service</dt><dd>{care}</dd></div><div><dt>Time</dt><dd>{time}</dd></div><div><dt>Mode</dt><dd>Video consultation</dd></div></dl>
            </div>
          ) : (
            <p key={m.id} className={`${w.bubble} ${m.me ? w.me : ""}`}>{m.text}</p>
          )
        ))}
        {typing && <p className={`${w.bubble} ${w.typing}`} aria-label="typing"><i /><i /><i /></p>}

        {!typing && (
          <div key={step + msgs.length} className={w.actions}>
            {step === "menu" && ["Book a consultation", "View my appointment", "Talk to support", "About REVIV"].map((k) => <button key={k} type="button" onClick={() => pickMenu(k)}>{k}</button>)}
            {step === "care" && CARE.map((k) => <button key={k} type="button" onClick={() => pickCare(k)}>{k}</button>)}
            {step === "doctor" && <button type="button" onClick={viewTimes}>View available times</button>}
            {step === "time" && (
              <div className={w.slots}>
                <p>Today</p><div>{TODAY.map((t) => <button key={t} type="button" onClick={() => pickTime("Today", t)}>{t}</button>)}</div>
                <p>Tomorrow</p><div>{TOMORROW.map((t) => <button key={t} type="button" onClick={() => pickTime("Tomorrow", t)}>{t}</button>)}</div>
              </div>
            )}
            {step === "confirm" && <div className={w.two}><button type="button" className={w.ok} onClick={confirm}>✓ Confirm</button><button type="button" onClick={change}>Change</button></div>}
            {step === "done" && <>
              <button type="button" className={w.primary}>Join consultation</button>
              <button type="button">Add to calendar</button>
              <button type="button" onClick={() => { setAuto(false); start(); }}>↺ Book again</button>
            </>}
          </div>
        )}
      </div>
      <div className={w.chatInput} aria-hidden="true"><span>Message</span><i /></div>
    </div>
  );
}
