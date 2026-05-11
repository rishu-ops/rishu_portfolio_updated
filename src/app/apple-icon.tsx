import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0a0a0a",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "#eee5d6",
          fontFamily: "system-ui, -apple-system, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 30% 30%, rgba(136,206,2,0.18), transparent 60%)",
            display: "flex",
          }}
        />
        <div
          style={{
            fontSize: 110,
            fontWeight: 800,
            letterSpacing: -6,
            lineHeight: 1,
            color: "#88ce02",
            display: "flex",
          }}
        >
          R
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 16,
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "rgba(238,229,214,0.7)",
            display: "flex",
          }}
        >
          Rishu
        </div>
      </div>
    ),
    { ...size },
  );
}
