import type { Metadata } from "next";
import CaseWellness from "@/components/case/CaseWellness";

export const metadata: Metadata = {
  title: "Digital Wellness Experience — Vivek Shitwal",
  description: "Case study: redesigning a wellness brand's India website and moving booking into a guided WhatsApp chat.",
};

export default function DigitalWellness() {
  return <CaseWellness />;
}
