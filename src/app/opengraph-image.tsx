import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name}: nursing, therapy and daily help at home in ${site.region}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#43243F", color: "white" }}>
        <div style={{ display: "flex", flex: 1, alignItems: "center", padding: "0 80px", fontSize: 76, lineHeight: 1.1, letterSpacing: -2 }}>
          {`Nursing, therapy and daily help at home in ${site.region}`}
        </div>
        <div style={{ display: "flex", background: "#F2B33D", color: "#2A2229", padding: "34px 80px", fontSize: 40 }}>{site.name}</div>
      </div>
    ),
    size,
  );
}
