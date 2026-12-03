import { ImageResponse } from "next/og";

// The card people see when the site is shared on LinkedIn, WhatsApp or Slack.
export const alt = "Vivek Shitwal, Senior UX Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px", background: "#FFFFFF", color: "#0A0A0A" }}>
        <svg width="1040" height="120" viewBox="0 0 1040 120" style={{ position: "absolute", left: 80, top: 140 }}>
          <path d="M0 80 C 180 20, 300 120, 470 60 S 760 10, 1040 70" fill="none" stroke="#0A0A0A" strokeWidth="3" />
        </svg>
        <div style={{ display: "flex", fontSize: 30, color: "#6A6A6A" }}>vivekux.com</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: "-0.04em", lineHeight: 1 }}>Vivek Shitwal</div>
          <div style={{ marginTop: 18, fontSize: 48, fontStyle: "italic", color: "#2A2A2A" }}>Senior UX Designer</div>
          <div style={{ marginTop: 34, fontSize: 28, color: "#4A4A4A" }}>Enterprise networks · AI + IoT · iOS design systems · Healthcare booking</div>
        </div>
      </div>
    ),
    size,
  );
}
