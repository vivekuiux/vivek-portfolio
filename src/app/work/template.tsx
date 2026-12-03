import type { ReactNode } from "react";
import ToTop from "@/components/case/ToTop";

// A template (not a layout) re-mounts on every navigation, so each case study starts at the top.
export default function WorkTemplate({ children }: { children: ReactNode }) {
  return (<><ToTop />{children}</>);
}
