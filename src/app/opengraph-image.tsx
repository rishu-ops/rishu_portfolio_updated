import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Rishu Rana — Fullstack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a0a0a",
          color: "#eee5d6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#8a8478" }}>
          <span>Portfolio · 2026</span>
          <span style={{ color: "#88ce02" }}>Available</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 200, fontWeight: 800, lineHeight: 0.9, letterSpacing: -6 }}>
            RISHU
          </div>
          <div style={{ fontSize: 200, fontWeight: 800, lineHeight: 0.9, letterSpacing: -6, color: "#88ce02" }}>
            RANA.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#eee5d6" }}>
          <span>Fullstack Developer · React · Next.js · Node</span>
          <span>rishurana639@gmail.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
