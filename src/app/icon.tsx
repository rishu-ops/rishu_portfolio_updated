import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Favicon: the navbar portrait, cropped to a circle around the face.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  const photo = `data:image/jpeg;base64,${readFileSync(join(process.cwd(), "public", "rishu-profile.jpg")).toString("base64")}`;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          borderRadius: "50%",
          overflow: "hidden",
          background: "#02594e",
        }}
      >
        {/* 682×1024 source → 64×96, nudged up so the face sits in the circle */}
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={photo} width={64} height={96} style={{ marginTop: -6 }} />
      </div>
    ),
    { ...size },
  );
}
