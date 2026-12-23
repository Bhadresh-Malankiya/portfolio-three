import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Bhadresh Malankiya, senior full stack engineer and tech lead";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public/images/portrait-card.png"), "base64");
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#741434", color: "#fff" }}>
      <div style={{ position: "absolute", left: 60, top: 64, display: "flex", flexDirection: "column", fontSize: 104, lineHeight: 0.98, letterSpacing: -5 }}><span>Bhadresh</span><span>Malankiya</span></div>
      <div style={{ position: "absolute", left: 64, bottom: 64, display: "flex", flexDirection: "column", fontSize: 34, lineHeight: 1.3 }}><span>Senior full stack engineer and tech lead</span><span style={{ color: "#f7dbe3" }}>SaaS, AI agents, systems that scale</span></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`data:image/png;base64,${photo}`} alt="" width={437} height={630} style={{ position: "absolute", right: 40, bottom: 0 }} />
    </div>,
    size,
  );
}
