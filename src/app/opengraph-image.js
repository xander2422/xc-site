import { ImageResponse } from "next/og";
import content from "../content";

// Edge runtime: Next 14.2's @vercel/og Node build fails on Windows paths at prerender.
export const runtime = "edge";
export const alt = content.meta.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { hero } = content;
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0A0A0A",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", color: "#7D7B74", fontSize: 26, marginBottom: 28 }}>
          {hero.label.join("  /  ")}
        </div>
        <div style={{ display: "flex", fontFamily: "serif", fontSize: 128, color: "#F2EFE6", lineHeight: 0.92, letterSpacing: "-0.02em" }}>
          {hero.firstName} {hero.lastName}
        </div>
        <div style={{ display: "flex", width: 80, height: 3, background: "#B9BC8C", marginTop: 44 }} />
      </div>
    ),
    size
  );
}
