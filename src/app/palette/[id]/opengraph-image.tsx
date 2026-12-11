import { ImageResponse } from "next/og";
import { getPaletteById } from "@/lib/data";
import { textContrast } from "@/lib/color";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: idParam } = await params;
  const match = idParam.match(/^(\d+)/);
  const id = match ? Number(match[1]) : NaN;
  const palette = Number.isFinite(id) ? await getPaletteById(id) : null;

  const colors = palette?.colors ?? ["FF6B6B", "FFD93D", "6BCB77", "4D96FF"];
  const name = palette?.name ?? "Color Palette";
  const sw = 1200 / colors.length;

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
          {colors.map((hex) => (
            <div
              key={hex}
              style={{
                width: sw,
                height: "100%",
                background: `#${hex}`,
                display: "flex",
                alignItems: "flex-end",
                padding: 24,
              }}
            >
              <div
                style={{
                  color: textContrast(hex),
                  fontSize: 28,
                  fontWeight: 600,
                  fontFamily: "sans-serif",
                }}
              >
                {hex}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "28px 48px",
            background: "#171717",
            color: "#ffffff",
          }}
        >
          <div style={{ fontSize: 44, fontWeight: 700, fontFamily: "sans-serif" }}>
            {name}
          </div>
          <div style={{ fontSize: 24, color: "#a1a1aa", fontFamily: "sans-serif" }}>
            Color Palettes
          </div>
        </div>
      </div>
    ),
    size,
  );
}
