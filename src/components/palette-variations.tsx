"use client";

import { useState } from "react";
import { hexToHsl, hslToHex } from "@/lib/color";
import { useCopy } from "@/lib/use-copy";

type VariationType = "shade" | "lighten" | "saturate" | "desaturate" | "warm" | "cool";

const TABS: { key: VariationType; label: string }[] = [
  { key: "shade", label: "Shade" },
  { key: "lighten", label: "Lighten" },
  { key: "saturate", label: "Saturate" },
  { key: "desaturate", label: "Desaturate" },
  { key: "warm", label: "Warm" },
  { key: "cool", label: "Cool" },
];

function generateVariations(colors: string[], type: VariationType): string[][] {
  switch (type) {
    case "shade":
      return [10, 20, 30].map((pct) =>
        colors.map((hex) => {
          const hsl = hexToHsl(hex);
          if (!hsl) return hex;
          return hslToHex(
            hsl.h,
            hsl.s,
            Math.max(0, hsl.l - pct),
          );
        }),
      );
    case "lighten":
      return [10, 20, 30].map((pct) =>
        colors.map((hex) => {
          const hsl = hexToHsl(hex);
          if (!hsl) return hex;
          return hslToHex(
            hsl.h,
            hsl.s,
            Math.min(100, hsl.l + pct),
          );
        }),
      );
    case "saturate":
      return [15, 30].map((pct) =>
        colors.map((hex) => {
          const hsl = hexToHsl(hex);
          if (!hsl) return hex;
          return hslToHex(
            hsl.h,
            Math.min(100, hsl.s + pct),
            hsl.l,
          );
        }),
      );
    case "desaturate":
      return [15, 30].map((pct) =>
        colors.map((hex) => {
          const hsl = hexToHsl(hex);
          if (!hsl) return hex;
          return hslToHex(
            hsl.h,
            Math.max(0, hsl.s - pct),
            hsl.l,
          );
        }),
      );
    case "warm":
      return [
        colors.map((hex) => {
          const hsl = hexToHsl(hex);
          if (!hsl) return hex;
          return hslToHex(
            (hsl.h + 10 + 360) % 360,
            hsl.s,
            hsl.l,
          );
        }),
      ];
    case "cool":
      return [
        colors.map((hex) => {
          const hsl = hexToHsl(hex);
          if (!hsl) return hex;
          return hslToHex(
            (hsl.h - 10 + 360) % 360,
            hsl.s,
            hsl.l,
          );
        }),
      ];
  }
}

function variationLabel(type: VariationType, index: number): string {
  switch (type) {
    case "shade":
      return `-${(index + 1) * 10}% lightness`;
    case "lighten":
      return `+${(index + 1) * 10}% lightness`;
    case "saturate":
      return `+${[15, 30][index]}% saturation`;
    case "desaturate":
      return `-${[15, 30][index]}% saturation`;
    case "warm":
      return "+10° hue (warm)";
    case "cool":
      return "-10° hue (cool)";
  }
}

export function PaletteVariations({
  colors,
  onUseVariation,
}: {
  colors: string[];
  onUseVariation?: (colors: string[]) => void;
}) {
  const [activeTab, setActiveTab] = useState<VariationType>("shade");
  const { copied, copy } = useCopy();

  const variations = generateVariations(colors, activeTab);

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center gap-1 overflow-x-auto border-b border-[var(--border)] px-4">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`whitespace-nowrap px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? "border-b-2 border-[var(--primary)] text-[var(--foreground)]"
                : "text-[var(--muted)] hover:text-[var(--foreground)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-4 p-4">
        {variations.map((variant, vi) => (
          <div key={vi} className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--muted)]">
                {variationLabel(activeTab, vi)}
              </span>
              {onUseVariation && (
                <button
                  type="button"
                  onClick={() => onUseVariation(variant)}
                  className="text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                >
                  Use this variation
                </button>
              )}
            </div>
            <div className="flex overflow-hidden rounded-lg border border-[var(--border)]">
              {variant.map((hex, ci) => {
                const isCopied = copied === `#${hex}`;
                return (
                  <button
                    key={ci}
                    type="button"
                    onClick={() => copy(`#${hex}`, `#${hex}`)}
                    title={`Copy #${hex}`}
                    className="group relative flex-1"
                  >
                    <div
                      className="h-14 w-full transition-transform group-hover:scale-105"
                      style={{ backgroundColor: `#${hex}` }}
                    />
                    <span className="block truncate bg-[var(--surface)] px-1 py-1 text-center text-[10px] font-medium text-[var(--muted)]">
                      {isCopied ? "Copied!" : `#${hex}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
