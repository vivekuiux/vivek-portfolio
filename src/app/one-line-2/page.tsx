import { redirect } from "next/navigation";

// The landing page is now the homepage. Old links to /one-line-2 still work.
export default function OneLine2() {
  redirect("/");
}
