import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { layers } from "@/data/model";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Bhadresh Malankiya, senior full stack engineer, tech lead and AI agent builder";
const shift = [-16, 26, -10, 20, -24, 14];

export default async function Image() {
  const photo = `data:image/png;base64,${await readFile(join(process.cwd(), "public/images/portrait-card.png"), "base64")}`;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#f6c9d3", color: "#741434" }}>
      <div style={{ position: "absolute", left: 60, top: 60, display: "flex", flexDirection: "column", fontSize: 128, fontWeight: 700, lineHeight: 0.92, letterSpacing: -7 }}><span>Bhadresh</span><span>Malankiya</span></div>
      <div style={{ position: "absolute", left: 64, bottom: 58, display: "flex", flexDirection: "column", fontSize: 34, lineHeight: 1.3, color: "#131926" }}><span>Senior full stack engineer, tech lead</span><span>and AI agent builder</span></div>
      {layers.map((layer, i) => <div key={layer.id} style={{ position: "absolute", display: "flex", overflow: "hidden", left: 700 + shift[i], top: (layer.from / 100) * 630, width: 437, height: ((layer.to - layer.from) / 100) * 630 }}><img src={photo} alt="" width={437} height={630} style={{ position: "absolute", left: 0, top: (-layer.from / 100) * 630 }} /></div>)}
    </div>,
    size,
  );
}
