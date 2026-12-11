"use client";

import {
  hexToRgb,
  hexToHsl,
  hexToHsv,
  hexToCmyk,
  textContrast,
  relativeLuminance,
  contrastRatio,
  closestNamedColor,
  classifyColor,
} from "@/lib/color";
import { CopyButton } from "@/components/copy-button";

export function ColorDetail({ hex }: { hex: string }) {
  const rgb = hexToRgb(hex);
  const hsl = hexToHsl(hex);
  const hsv = hexToHsv(hex);
  const cmyk = hexToCmyk(hex);
  if (!rgb || !hsl || !hsv || !cmyk) return null;

  const name = closestNamedColor(hex).name;
  const bucket = classifyColor(hex);
  const lum = relativeLuminance(hex);
  const tone = lum > 0.5 ? "Light" : "Dark";
  const fg = textContrast(hex);
  const onWhite = Number(contrastRatio(hex, "FFFFFF").toFixed(2));
  const onBlack = Number(contrastRatio(hex, "000000").toFixed(2));
  const wcagWhite = onWhite >= 4.5 ? (onWhite >= 7 ? "AAA" : "AA") : "Fail";
  const wcagBlack = onBlack >= 4.5 ? (onBlack >= 7 ? "AAA" : "AA") : "Fail";

  const values = [
    { label: "HEX", value: `#${hex}` },
    { label: "RGB", value: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` },
    { label: "HSL", value: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` },
    { label: "HSV", value: `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)` },
    { label: "CMYK", value: `cmyk(${cmyk.c}, ${cmyk.m}, ${cmyk.y}, ${cmyk.k})` },
  ];

  return (
    <div className="group card card-hover overflow-hidden">
      <div
        className="relative flex h-56 items-end p-5"
        style={{ background: `#${hex}` }}
      >
        <span
          className="absolute right-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide backdrop-blur-sm"
          style={{ backgroundColor: `${fg}22`, color: fg }}
        >
          {tone} · {bucket}
        </span>
        <div className="w-full">
          <p className="font-mono-codes text-2xl font-bold tracking-tight" style={{ color: fg }}>
            #{hex}
          </p>
          <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider opacity-80" style={{ color: fg }}>
            {name}
          </p>
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div className="grid grid-cols-3 gap-1.5">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] p-2">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--faint)]">
              Luminance
            </p>
            <p className="font-mono-codes text-xs text-[var(--foreground)]">
              {lum.toFixed(2)}
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] p-2">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--faint)]">
              On white
            </p>
            <p className="flex items-center gap-1.5 font-mono-codes text-xs text-[var(--foreground)]">
              {onWhite}
              <span
                className={`rounded px-1 text-[9px] font-bold ${
                  wcagWhite === "Fail"
                    ? "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300"
                    : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300"
                }`}
              >
                {wcagWhite}
              </span>
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] p-2">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--faint)]">
              On black
            </p>
            <p className="flex items-center gap-1.5 font-mono-codes text-xs text-[var(--foreground)]">
              {onBlack}
              <span
                className={`rounded px-1 text-[9px] font-bold ${
                  wcagBlack === "Fail"
                    ? "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300"
                    : "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300"
                }`}
              >
                {wcagBlack}
              </span>
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          {values.map((v) => (
            <div
              key={v.label}
              className="flex items-center justify-between gap-2 rounded-lg px-1 py-0.5 transition-colors hover:bg-[var(--surface-soft)]"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className="w-9 shrink-0 text-[10px] font-semibold uppercase tracking-wide text-[var(--faint)]">
                  {v.label}
                </span>
                <code
                  className="truncate font-mono-codes text-[11px] text-[var(--foreground)]"
                  title={v.value}
                >
                  {v.value}
                </code>
              </div>
              <CopyButton
                text={v.value}
                label="Copy"
                className="shrink-0 rounded-md p-1.5 text-[var(--faint)] transition-colors hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]"
              />
            </div>
          ))}
        </div>

        <div className="mt-1 flex items-center gap-2 rounded-lg bg-[var(--surface-soft)] px-3 py-2.5">
          <span className="text-[10px] font-semibold uppercase tracking-wide text-[var(--faint)]">
            Text
          </span>
          <span
            className="flex h-6 w-9 items-center justify-center rounded font-mono-codes text-[10px] font-bold"
            style={{ backgroundColor: `#${hex}`, color: fg }}
          >
            Ab
          </span>
          <p className="min-w-0 text-xs leading-snug text-[var(--muted)]">
            Pair with{" "}
            <code className="font-mono-codes text-[var(--foreground)]">{fg}</code>{" "}
            text on this color
          </p>
        </div>
      </div>
    </div>
  );
}
