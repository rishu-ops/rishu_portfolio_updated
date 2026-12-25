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
          background: "#faf6ef",
          color: "#334155",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#586172" }}>
          <span>Portfolio · 2026</span>
          <span style={{ color: "#02594e" }}>Available</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 200, fontWeight: 800, lineHeight: 0.9, letterSpacing: -6 }}>
            RISHU
          </div>
          <div style={{ fontSize: 200, fontWeight: 800, lineHeight: 0.9, letterSpacing: -6, color: "#02594e" }}>
            RANA.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#334155" }}>
          <span>Fullstack Developer · React · Next.js · Node</span>
          <span>rishurana639@gmail.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
