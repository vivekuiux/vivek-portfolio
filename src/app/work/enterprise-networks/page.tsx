import type { Metadata } from "next";
import CaseNetworks from "@/components/case/CaseNetworks";

export const metadata: Metadata = {
  title: "Visualizing Enterprise Networks — Vivek Shitwal",
  description: "Case study: how I turned a topology-map brief into one source of truth for planning, deploying and monitoring enterprise networks.",
};

export default function EnterpriseNetworks() {
  return <CaseNetworks />;
}
