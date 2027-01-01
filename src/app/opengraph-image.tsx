import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Bhadreshkumar Malankiya. Senior software engineer and technical lead, full stack. Don't take my word for it. Try the work.";

const bars = [["#3324b0", "#fff", "ExtendedForms"], ["#cfe2ff", "#10204a", "Quzo.ai"], ["#07140f", "#e6f5ec", "CompassRT"], ["#f4c531", "#251a02", "AI agents"], ["#1b1814", "#e3bd62", "VocalXI"], ["#ff5b45", "#1d0703", "LazyXI"]];

export default async function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#fff", color: "#14151c" }}>
      <div style={{ display: "flex", padding: "44px 52px 0", fontSize: 98, letterSpacing: -5, lineHeight: 1 }}>Bhadreshkumar Malankiya</div>
      <div style={{ display: "flex", padding: "26px 58px 0", fontSize: 32 }}>Senior Software Engineer / Technical Lead, Full Stack</div>
      <div style={{ display: "flex", marginTop: "auto", height: 330 }}>
        {bars.map(([bg, fg, name]) => <div key={name} style={{ display: "flex", flex: 1, background: bg, color: fg, padding: "20px 16px", fontSize: 24, alignItems: "flex-end" }}>{name}</div>)}
      </div>
    </div>,
    size,
  );
}
