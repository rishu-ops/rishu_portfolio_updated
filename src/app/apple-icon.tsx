import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Apple touch icon: the navbar portrait (iOS rounds the corners itself).
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const photo = `data:image/jpeg;base64,${readFileSync(join(process.cwd(), "public", "rishu-profile.jpg")).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", overflow: "hidden", background: "#02594e" }}>
        {/* 682×1024 source → 180×270, nudged up so the face is centred */}
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={photo} width={180} height={270} style={{ marginTop: -18 }} />
      </div>
    ),
    { ...size },
  );
}
