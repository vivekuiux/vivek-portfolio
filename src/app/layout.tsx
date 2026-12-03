import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Sans_Condensed, IBM_Plex_Serif, IBM_Plex_Mono } from "next/font/google";
import { GeistPixelSquare, GeistPixelCircle } from "geist/font/pixel";
import "./globals.css";

const cond = IBM_Plex_Sans_Condensed({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-cond" });
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-sans" });
const serif = IBM_Plex_Serif({ subsets: ["latin"], weight: ["400"], style: ["italic"], variable: "--font-serif" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://vivekux.com"),
  title: "Vivek Shitwal — Senior UX Designer",
  description:
    "Vivek is a senior UX designer in Gurgaon who untangles complex systems into products people can actually use.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F1EEE6" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0D10" },
  ],
};

// Runs before first paint: show the loader only on the first visit of a session,
// and never for visitors who prefer reduced motion.
const bootScript = `try{var d=document.documentElement;if(sessionStorage.getItem('vx-boot')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('booted')}sessionStorage.setItem('vx-boot','1')}catch(e){document.documentElement.classList.add('booted')}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [
    cond.variable,
    sans.variable,
    serif.variable,
    mono.variable,
    GeistPixelSquare.variable,
    GeistPixelCircle.variable,
  ].join(" ");
  return (
    <html lang="en" className={fonts} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
