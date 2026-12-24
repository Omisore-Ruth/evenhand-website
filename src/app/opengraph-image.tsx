import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name}: nursing, therapy and daily help at home in ${site.region}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#F5B942", color: "#43243F" }}>
        <div style={{ display: "flex", flex: 1, alignItems: "center", padding: "0 80px", fontSize: 76, lineHeight: 1.1, letterSpacing: -2 }}>
          {`Nursing, therapy and daily help at home in ${site.region}`}
        </div>
        <div style={{ display: "flex", background: "#43243F", color: "white", padding: "34px 80px", fontSize: 40, alignItems: "center", gap: 28 }}><svg width="92" height="55" viewBox="6 22 84 50" fill="none" strokeWidth="15" strokeLinecap="round"><path d="M20 34H56" stroke="#F5B942" /><path d="M16 62H54C70 62 80 52 80 34" stroke="#fff" /></svg>{site.name}</div>
      </div>
    ),
    size,
  );
}
