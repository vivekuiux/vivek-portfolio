import type { Metadata } from "next";
import CaseGlass from "@/components/case/CaseGlass";

export const metadata: Metadata = {
  title: "iOS Glass Migration — Vivek Shitwal",
  description: "Case study: moving an iOS app to Apple's glass look with a Figma tool I built, and the design rules that came from its mistakes.",
};

export default function IosGlass() {
  return <CaseGlass />;
}
