import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          borderRadius: 40,
          overflow: "hidden",
          background: "#ffffff",
        }}
      >
        <div style={{ display: "flex", width: "50%", height: "100%", flexDirection: "column" }}>
          <div style={{ display: "flex", flex: 1, background: "#FF6B6B" }} />
          <div style={{ display: "flex", flex: 1, background: "#FFD93D" }} />
        </div>
        <div style={{ display: "flex", width: "50%", height: "100%", flexDirection: "column" }}>
          <div style={{ display: "flex", flex: 1, background: "#4D96FF" }} />
          <div style={{ display: "flex", flex: 1, background: "#6BCB77" }} />
        </div>
      </div>
    ),
    size,
  );
}
