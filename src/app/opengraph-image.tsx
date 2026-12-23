import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Follow one tap. Bhadresh Malankiya, senior software engineer and AI forward deployed engineer";

export default async function Image() {
  const sea = await readFile(join(process.cwd(), "public/images/og-sea.jpg"), "base64");
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", color: "#fff" }}>
      <img src={`data:image/jpeg;base64,${sea}`} alt="" width={1200} height={630} style={{ position: "absolute", left: 0, top: 0 }} />
      <div style={{ position: "absolute", left: 56, top: 60, display: "flex", fontSize: 36 }}>Bhadresh Malankiya</div>
      <div style={{ position: "absolute", left: 52, bottom: 130, display: "flex", fontSize: 128, letterSpacing: -8, lineHeight: 1 }}>Follow one tap.</div>
      <div style={{ position: "absolute", left: 58, bottom: 62, display: "flex", fontSize: 30 }}>Senior software engineer, AI forward deployed engineer</div>
    </div>,
    size,
  );
}
