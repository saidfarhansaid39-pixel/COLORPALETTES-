import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TITLE } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COLORS = ["FF6B6B", "FFD93D", "6BCB77", "4D96FF", "C084FC", "F472B6"];
const sw = 1200 / COLORS.length;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#171717",
        }}
      >
        <div style={{ display: "flex", flex: 1 }}>
          {COLORS.map((hex) => (
            <div
              key={hex}
              style={{
                width: sw,
                height: "100%",
                background: `#${hex}`,
              }}
            />
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "48px 64px",
            background: "#171717",
            color: "#ffffff",
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 800, fontFamily: "sans-serif" }}>
            {SITE_NAME}
          </div>
          <div style={{ fontSize: 28, marginTop: 16, color: "#a1a1aa", fontFamily: "sans-serif" }}>
            {SITE_TITLE}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
