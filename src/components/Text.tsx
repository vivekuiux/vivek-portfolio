"use client";
import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { bootDelay, decode, print, reducedMotion, useInViewOnce } from "@/lib/motion";

/**
 * Decoded machine label (Geist Pixel). Screen readers always get the real text;
 * the scramble is visual only (lesson from the audit: never split text for AT).
 */
export function Decode({ text, className = "pix", atBoot = false }: { text: string; className?: string; atBoot?: boolean }) {
  const [ref, seen] = useInViewOnce<HTMLSpanElement>(0.2);
  const [shown, setShown] = useState(text);
  useEffect(() => {
    if (!seen) return;
    let cancel = () => {};
    const t = window.setTimeout(() => (cancel = decode(text, setShown)), atBoot ? bootDelay() : 0);
    return () => {
      window.clearTimeout(t);
      cancel();
    };
  }, [seen, text, atBoot]);
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </span>
  );
}

/** Heading that "prints" left → right in hard steps when it first comes into view. */
export function Print({
  as: Tag = "h2",
  className,
  children,
  atBoot = false,
  extraDelay = 0,
  cursor = false,
  ...rest
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  atBoot?: boolean;
  extraDelay?: number;
  cursor?: boolean;
  [k: string]: unknown;
}) {
  const [ref, seen] = useInViewOnce<HTMLElement>(0.25);
  const inner = useRef<HTMLSpanElement>(null);
  const [showCursor, setShowCursor] = useState(false);
  // Hidden by JS only (no-JS visitors and reduced-motion users always see the text).
  useEffect(() => {
    if (!seen && inner.current && !reducedMotion()) inner.current.style.clipPath = "inset(-10% 100% -10% 0)";
  }, [seen]);
  useEffect(() => {
    if (!seen || !inner.current) return;
    const delay = (atBoot ? bootDelay() : 0) + extraDelay;
    inner.current.style.clipPath = "";
    const anim = print(inner.current, delay);
    if (anim && cursor) {
      const t1 = window.setTimeout(() => setShowCursor(true), delay + 900);
      const t2 = window.setTimeout(() => setShowCursor(false), delay + 1900);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
  }, [seen, atBoot, extraDelay, cursor]);
  return (
    <Tag ref={ref} className={className} {...rest}>
      <span ref={inner} style={{ display: "block" }}>
        {children}
        {cursor && (
          <span className="cursor" aria-hidden="true" style={{ visibility: showCursor ? "visible" : "hidden" }}>
            ▌
          </span>
        )}
      </span>
    </Tag>
  );
}
