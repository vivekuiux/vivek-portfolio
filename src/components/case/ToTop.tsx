"use client";
import { useLayoutEffect } from "react";

/** Case pages always open at the top. Next keeps the old scroll position when the
 *  first thing on the new page (our sticky header) already looks "in view". */
export default function ToTop() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);
  return null;
}
