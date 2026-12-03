import type { Metadata } from "next";
import CaseControlTower from "@/components/case/CaseControlTower";

export const metadata: Metadata = {
  title: "AI + IoT Control Tower — Vivek Shitwal",
  description: "Case study: designing an AI + IoT platform where cameras spot trouble, an edge box decides, and poles and a control room respond.",
};

export default function ControlTower() {
  return <CaseControlTower />;
}
