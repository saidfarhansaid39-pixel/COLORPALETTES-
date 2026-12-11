"use client";

import { useMemo, useState } from "react";
import {
  normalizeHex,
  hexToRgb,
  hexToHsl,
  hexToHsv,
  hexToCmyk,
  hexToRgba,
  closestNamedColor,
  textContrast,
  shades,
  tints,
  tones,
  contrastRatio,
} from "@/lib/color";
import { track } from "@/lib/analytics";
import { useCopy } from "@/lib/use-copy";

const HISTORY_KEY = "tcp-converter-history";

function loadHistory(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    return parsed.filter((h) => normalizeHex(h)).slice(0, 8);
  } catch {
    return [];
  }
}

export function ColorConverterTool() {
  const [hex, setHex] = useState("E63946");
  const [alpha, setAlpha] = useState(100);
  const [history, setHistory] = useState<string[]>(() => loadHistory());
  const { copied, copy } = useCopy();

  const valid = normalizeHex(hex);
  const rgb = valid ? hexToRgb(valid) : null;
  const hsl = valid ? hexToHsl(valid) : null;
  const hsv = valid ? hexToHsv(valid) : null;
  const cmyk = valid ? hexToCmyk(valid) : null;
  const rgba = valid ? hexToRgba(valid, alpha / 100) : null;
  const name = valid ? closestNamedColor(valid) : null;
  const onWhite = valid ? contrastRatio(valid, "FFFFFF") : null;
  const onBlack = valid ? contrastRatio(valid, "000000") : null;

  const rows: { label: string; value: string; css: string }[] = valid
    ? [
        { label: "HEX", value: `#${valid}`, css: `#${valid}` },
        { label: "RGB", value: rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : "", css: rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : "" },
        { label: "RGBA", value: rgba ?? "", css: rgba ?? "" },
        { label: "HSL", value: hsl ? `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` : "", css: hsl ? `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` : "" },
        { label: "HSLA", value: hsl ? `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${alpha / 100})` : "", css: hsl ? `hsla(${hsl.h}, ${hsl.s}%, ${hsl.l}%, ${alpha / 100})` : "" },
        { label: "HSV", value: hsv ? `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)` : "", css: hsv ? `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)` : "" },
        { label: "HSB", value: hsv ? `hsb(${hsv.h}, ${hsv.s}%, ${hsv.v}%)` : "", css: hsv ? `hsb(${hsv.h}, ${hsv.s}%, ${hsv.v}%)` : "" },
        { label: "CMYK", value: cmyk ? `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)` : "", css: cmyk ? `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)` : "" },
        { label: "CSS variable", value: `--color: #${valid};`, css: `--color: #${valid};` },
        { label: "Tailwind class", value: `bg-[#${valid}]`, css: `bg-[#${valid}]` },
      ]
    : [];

  const steps = useMemo(() => {
    if (!valid) return { shades: [] as string[], tints: [] as string[], tones: [] as string[] };
    return {
      shades: shades(valid, 8),
      tints: tints(valid, 8),
      tones: tones(valid, 8),
    };
  }, [valid]);

  function setAndSave(next: string) {
    setHex(next);
    const norm = normalizeHex(next);
    if (!norm) return;
    setHistory((prev) => {
      const nextList = [norm, ...prev.filter((h) => h !== norm)].slice(0, 8);
      try {
        window.localStorage.setItem(HISTORY_KEY, JSON.stringify(nextList));
      } catch {}
      return nextList;
    });
  }

  function randomize() {
    const r = () => Math.floor(Math.random() * 256).toString(16).padStart(2, "0");
    setAndSave(`${r()}${r()}${r()}`);
    track("tool_used", { tool: "color-converter", action: "random" });
  }

  const cssSnippet = valid
    ? `:root {\n  --color: #${valid};\n  --color-rgb: ${rgb?.r ?? 0}, ${rgb?.g ?? 0}, ${rgb?.b ?? 0};\n  --color-rgba: rgba(${rgb?.r ?? 0}, ${rgb?.g ?? 0}, ${rgb?.b ?? 0}, ${alpha / 100});\n}`
    : "";

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <label htmlFor="conv-hex" className="mb-2 block text-xs font-medium text-zinc-500 dark:text-zinc-400">
            Enter a color
          </label>
          <div className="flex items-center gap-3 rounded-xl border border-zinc-300 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
            <input
              type="color"
              value={valid ? `#${valid}` : "#EEEEEE"}
              onChange={(e) => setAndSave(e.target.value.replace(/^#/, ""))}
              aria-label="Color picker"
              className="h-11 w-11 shrink-0 cursor-pointer border-0 bg-transparent p-0"
            />
            <input
              id="conv-hex"
              value={hex}
              onChange={(e) => setHex(e.target.value)}
              placeholder="e.g. #E63946 or red"
              className="flex-1 rounded-lg border border-transparent bg-transparent font-mono text-lg text-zinc-900 focus:border-zinc-300 focus:outline-none dark:text-zinc-100"
              aria-label="Color value"
            />
            <span
              className="h-11 w-11 shrink-0 rounded-lg border border-zinc-200 dark:border-zinc-700"
              style={{ background: valid ? `#${valid}` : "#EEEEEE" }}
              aria-hidden
            />
          </div>
          <p className={`mt-2 text-sm ${valid ? "text-zinc-500 dark:text-zinc-400" : "text-red-600 dark:text-red-400"}`}>
            {valid ? `#${valid} — ${name?.name} (${name?.family})` : "That doesn’t look like a valid hex code. Try a 3 or 6 digit code."}
          </p>

          <div className="mt-4 flex items-center gap-3">
            <label htmlFor="conv-alpha" className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Alpha
            </label>
            <input
              id="conv-alpha"
              type="range"
              min={0}
              max={100}
              value={alpha}
              onChange={(e) => setAlpha(Number(e.target.value))}
              className="h-3 flex-1 cursor-pointer appearance-none rounded-full"
              style={{ background: `linear-gradient(to right, rgba(230,57,70,0), ${valid ? `#${valid}` : "#E63946"})` }}
            />
            <span className="w-12 text-right text-sm tabular-nums text-zinc-600 dark:text-zinc-300">{alpha}%</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={randomize}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 12a8 8 0 0 1 14.9-3M20 12a8 8 0 0 1-14.9 3M18 4v5h-5M6 20v-5h5" /></svg>
              Random
            </button>
            {history.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-zinc-400 dark:text-zinc-500">Recent:</span>
                {history.map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setAndSave(h)}
                    title={`#${h}`}
                    aria-label={`Use #${h}`}
                    className="h-6 w-6 rounded-md border border-zinc-200 transition-transform hover:scale-110 dark:border-zinc-700"
                    style={{ background: `#${h}` }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <div
            className="relative flex min-h-36 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700"
            style={{
              backgroundImage: "linear-gradient(45deg,#ccc 25%,transparent 25%),linear-gradient(-45deg,#ccc 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#ccc 75%),linear-gradient(-45deg,transparent 75%,#ccc 75%)",
              backgroundSize: "16px 16px",
              backgroundPosition: "0 0,0 8px,8px -8px,-8px 0",
            }}
          >
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: valid ? hexToRgba(valid, alpha / 100) ?? "#EEEEEE" : "#EEEEEE" }}
            >
              <p
                className="text-lg font-bold"
                style={{ color: valid ? textContrast(valid) : "#888" }}
              >
                {valid ? `#${valid}` : "Preview"}
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-zinc-50 p-3 dark:bg-zinc-950">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Contrast on white</p>
              <p className={`mt-1 text-lg font-bold tabular-nums ${onWhite && onWhite >= 4.5 ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-800 dark:text-zinc-200"}`}>
                {onWhite ? `${onWhite}:1` : "—"}
              </p>
              {onWhite && (
                <p className="text-[11px] text-zinc-400">
                  {onWhite >= 7 ? "AAA" : onWhite >= 4.5 ? "AA" : onWhite >= 3 ? "AA large" : "Below AA"}
                </p>
              )}
            </div>
            <div className="rounded-xl bg-zinc-50 p-3 dark:bg-zinc-950">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Contrast on black</p>
              <p className={`mt-1 text-lg font-bold tabular-nums ${onBlack && onBlack >= 4.5 ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-800 dark:text-zinc-200"}`}>
                {onBlack ? `${onBlack}:1` : "—"}
              </p>
              {onBlack && (
                <p className="text-[11px] text-zinc-400">
                  {onBlack >= 7 ? "AAA" : onBlack >= 4.5 ? "AA" : onBlack >= 3 ? "AA large" : "Below AA"}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-2">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center gap-3 rounded-lg border border-zinc-100 px-3 py-2 dark:border-zinc-800"
          >
            <span className="w-32 shrink-0 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {row.label}
            </span>
            <code className="flex-1 truncate font-mono text-sm text-zinc-800 dark:text-zinc-200">{row.value}</code>
            <button
              type="button"
              onClick={() => {
                copy(row.css, `${row.label} copied!`);
                track("color_copied", { format: row.label, tool: "color-converter" });
              }}
              className="shrink-0 rounded-md border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {copied === `${row.label} copied!` ? "Copied!" : "Copy"}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {([
          { label: "Shades", list: steps.shades },
          { label: "Tints", list: steps.tints },
          { label: "Tones", list: steps.tones },
        ] as const).map((g) => (
          <div key={g.label}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {g.label}
            </p>
            <div className="flex h-9 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
              {g.list.map((c, i) => (
                <button
                  key={i}
                  type="button"
                  title={`#${c}`}
                  onClick={() => {
                    setAndSave(c);
                    copy(`#${c}`, `#${c} copied!`);
                    track("color_copied", { format: "hex", tool: "color-converter" });
                  }}
                  className="flex-1 transition-transform hover:z-10 hover:scale-125"
                  style={{ background: `#${c}` }}
                  aria-label={`Copy #${c}`}
                />
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-zinc-400 dark:text-zinc-500">
              Click any swatch to use it
            </p>
          </div>
        ))}
      </div>

      {valid && (
        <div className="mt-8 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              CSS snippet
            </p>
            <button
              type="button"
              onClick={() => {
                copy(cssSnippet, "CSS snippet copied!");
                track("color_copied", { format: "css", tool: "color-converter" });
              }}
              className="rounded-md border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {copied === "CSS snippet copied!" ? "Copied!" : "Copy CSS"}
            </button>
          </div>
          <pre className="overflow-x-auto whitespace-pre-wrap break-all font-mono text-xs text-zinc-700 dark:text-zinc-300">
            {cssSnippet}
          </pre>
        </div>
      )}
    </div>
  );
}