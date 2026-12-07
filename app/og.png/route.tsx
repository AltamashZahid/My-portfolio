import { ImageResponse } from "next/og";
import { hero, site } from "@/data/portfolio";

// Rendered once at build time into out/og.png (used for Open Graph / Twitter cards).
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0d0d0b",
          color: "#edeae3",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, letterSpacing: 4, color: "#ff7043", fontFamily: "monospace" }}>
          <div style={{ width: 48, height: 2, background: "#ff7043" }} />
          {hero.eyebrow.toUpperCase()}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 128, lineHeight: 1, letterSpacing: -4 }}>
            {site.name}
            <span style={{ color: "#ff7043" }}>.</span>
          </div>
          <div style={{ marginTop: 32, fontSize: 38, lineHeight: 1.3, color: "#c9c5bc", maxWidth: 1000, fontFamily: "sans-serif" }}>
            {hero.intro}
          </div>
        </div>
        <div style={{ fontSize: 24, color: "#98948b", fontFamily: "monospace" }}>{hero.subline}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
