import type { Metadata } from "next";
import OneLine from "@/components/one-line/OneLine";
import Clothesline from "@/components/clothesline/Clothesline";
import ThinkLine from "@/components/thinkline/ThinkLine";
import PhotoTunnel from "@/components/tunnel/PhotoTunnel";
import FooterCrowd from "@/components/footer/FooterCrowd";

// The homepage. (/one-line-2 redirects here.)
export const metadata: Metadata = {
  title: "Vivek Shitwal — Senior UX Designer",
  description: "Senior UX designer in Gurgaon. I take tangled, complicated products and make them feel obvious: enterprise networks, an AI + IoT platform, iOS design systems and healthcare booking.",
};

export default function Home() {
  return (
    <main>
      <OneLine />
      <Clothesline />
      <ThinkLine />
      <PhotoTunnel />
      <FooterCrowd />
    </main>
  );
}
