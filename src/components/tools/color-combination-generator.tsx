"use client";

import { useMemo, useState } from "react";
import {
  normalizeHex,
  harmonize,
  closestNamedColor,
  textContrast,
  hexToRgb,
} from "@/lib/color";
import type { HarmonyType } from "@/lib/color";
import { track } from "@/lib/analytics";
import { useCopy } from "@/lib/use-copy";
import {
  exportPalettePng,
  exportPaletteSvg,
  exportPaletteJson,
  exportCss,
  exportCssVars,
} from "@/components/tools/export-helpers";

const HARMONIES: { key: HarmonyType; label: string; description: string }[] = [
  { key: "complementary", label: "Complementary", description: "Opposite on the wheel — high contrast, high energy." },
  { key: "analogous", label: "Analogous", description: "Neighbors on the wheel — harmonious and calm." },
  { key: "triadic", label: "Triadic", description: "Three evenly spaced hues — balanced and vibrant." },
  { key: "tetradic", label: "Tetradic", description: "Two complementary pairs — rich, full palettes." },
  { key: "split-complementary", label: "Split complementary", description: "Base plus the two neighbors of its complement — softer contrast." },
  { key: "monochromatic", label: "Monochromatic", description: "One hue at different lightness levels — clean and cohesive." },
];

const NAMES: Record<HarmonyType, string> = {
  complementary: "Complementary",
  analogous: "Analogous",
  triadic: "Triadic",
  tetradic: "Tetradic",
  "split-complementary": "Split complementary",
  monochromatic: "Monochromatic",
};

const SIZES = [2, 3, 4, 5];

export function ColorCombinationGeneratorTool() {
  const [base, setBase] = useState("E63946");
  const [type, setType] = useState<HarmonyType>("complementary");
  const [size, setSize] = useState(5);
  const [customs, setCustoms] = useState<Record<number, string>>({});
  const [locks, setLocks] = useState<Record<number, boolean>>({});
  const { copied, copy } = useCopy();

  const baseHex = normalizeHex(base) ?? "E63946";

  const generated = useMemo(
    () => harmonize(baseHex, type, size).filter((c) => c !== baseHex).slice(0, size - 1),
    [baseHex, type, size],
  );

  const all = useMemo(() => {
    const list = [baseHex, ...generated].slice(0, size);
    return list.map((c, i) => (customs[i] ? normalizeHex(customs[i]) ?? c : c));
  }, [baseHex, generated, size, customs]);

  function shuffle() {
    const r = () => Math.floor(Math.random() * 256).toString(16).padStart(2, "0");
    const next = `${r()}${r()}${r()}`;
    if (!locks[0]) setBase(next);
    setCustoms((prev) => {
      const updated: Record<number, string> = { ...prev };
      for (let i = 1; i < size; i++) {
        if (locks[i]) continue;
        const rr = () => Math.floor(Math.random() * 256).toString(16).padStart(2, "0");
        updated[i] = `${rr()}${rr()}${rr()}`;
      }
      return updated;
    });
    track("palette_generated", { mode: type, tool: "color-combination-generator" });
  }

  function setColor(i: number, value: string) {
    if (i === 0) setBase(value);
    else setCustoms((prev) => ({ ...prev, [i]: value }));
  }

  function toggleLock(i: number) {
    setLocks((prev) => ({ ...prev, [i]: !prev[i] }));
  }

  const cssText = all.map((c) => `#${c}`).join(", ");

  function copyTailwind() {
    copy(all.map((c) => `bg-[#${c}]`).join(" "), "Tailwind classes copied!");
    track("color_copied", { format: "tailwind", tool: "color-combination-generator" });
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
      <div className="flex flex-wrap items-end gap-4">
        <label className="flex flex-col gap-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
          Base color
          <span className="flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 dark:border-zinc-700 dark:bg-zinc-950">
            <input
              type="color"
              value={`#${baseHex}`}
              onChange={(e) => {
                setBase(e.target.value.replace(/^#/, ""));
                track("color_selected", { tool: "color-combination-generator", target: "base" });
              }}
              aria-label="Base color"
              className="h-7 w-9 cursor-pointer border-0 bg-transparent p-0"
            />
            <span className="text-sm tabular-nums text-zinc-700 dark:text-zinc-300">#{baseHex}</span>
          </span>
        </label>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Harmony</span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as HarmonyType)}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            aria-label="Harmony type"
          >
            {HARMONIES.map((h) => (
              <option key={h.key} value={h.key}>
                {h.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Size</span>
          <div className="flex gap-1 rounded-lg border border-zinc-300 p-1 dark:border-zinc-700">
            {SIZES.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setSize(n)}
                aria-pressed={size === n}
                className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                  size === n
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={shuffle}
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 12a8 8 0 0 1 14.9-3M20 12a8 8 0 0 1-14.9 3M18 4v5h-5M6 20v-5h5" /></svg>
          Shuffle
        </button>
        <button
          type="button"
          onClick={() => {
            copy(cssText, "Palette copied!");
            track("color_copied", { format: "all", tool: "color-combination-generator" });
          }}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {copied === "Palette copied!" ? "Copied!" : "Copy all"}
        </button>
        <button
          type="button"
          onClick={copyTailwind}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {copied === "Tailwind classes copied!" ? "Copied!" : "Copy Tailwind"}
        </button>
      </div>

      <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-300">
        <span className="font-semibold">{NAMES[type]}</span> —{" "}
        {HARMONIES.find((h) => h.key === type)?.description}
      </p>

      <div className="mt-4 flex h-20 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
        {all.map((c, i) => (
          <div key={`${c}-${i}`} className="flex flex-1 items-end p-2" style={{ background: `#${c}` }}>
            <span className="text-[10px] font-bold" style={{ color: textContrast(c) }}>
              #{c}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        {all.map((c, i) => {
          const n = closestNamedColor(c);
          const rgb = hexToRgb(c);
          const locked = !!locks[i];
          return (
            <div key={`${c}-${i}`} className="flex items-center gap-3 rounded-lg border border-zinc-100 px-3 py-2 dark:border-zinc-800">
              <input
                type="color"
                value={`#${c}`}
                onChange={(e) => setColor(i, e.target.value.replace(/^#/, ""))}
                aria-label={`Edit color ${i + 1}`}
                className="h-8 w-9 shrink-0 cursor-pointer rounded-md border border-zinc-200 bg-transparent p-0 dark:border-zinc-700"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-zinc-800 dark:text-zinc-200">{n.name}</p>
                <p className="text-xs capitalize text-zinc-400">
                  {n.family} · {rgb ? `${rgb.r}, ${rgb.g}, ${rgb.b}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleLock(i)}
                aria-pressed={locked}
                title={locked ? "Unlock this color" : "Lock this color"}
                aria-label={`${locked ? "Unlock" : "Lock"} color ${i + 1}`}
                className={`shrink-0 rounded-md border p-1.5 transition-colors ${
                  locked
                    ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                    : "border-zinc-200 text-zinc-400 hover:text-zinc-700 dark:border-zinc-700 dark:hover:text-zinc-200"
                }`}
              >
                {locked ? (
                  <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 11h14v9H5zM8 11V7a4 4 0 0 1 8 0v4" /></svg>
                ) : (
                  <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 11h14v9H5zM8 11V7a4 4 0 0 1 8 0v4" opacity="0.45" /></svg>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  copy(`#${c}`, `#${c} copied!`);
                  track("color_copied", { format: "hex", tool: "color-combination-generator" });
                }}
                className="ml-auto shrink-0 rounded-md border border-zinc-200 px-2.5 py-1 font-mono text-xs text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {copied === `#${c} copied!` ? "Copied!" : `#${c}`}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {(
          [
            { label: "PNG", fn: () => exportPalettePng(NAMES[type], all) },
            { label: "SVG", fn: () => exportPaletteSvg(NAMES[type], all) },
            { label: "JSON", fn: () => exportPaletteJson(NAMES[type], all) },
            { label: "CSS", fn: () => exportCss(NAMES[type], all) },
            { label: "CSS vars", fn: () => exportCssVars(NAMES[type], all) },
          ] as const
        ).map((btn) => (
          <button
            key={btn.label}
            type="button"
            onClick={() => {
              btn.fn();
              track("palette_downloaded", { format: btn.label.toLowerCase(), tool: "color-combination-generator" });
            }}
            className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {btn.label}
          </button>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-zinc-50 p-4 text-xs text-zinc-500 dark:bg-zinc-950 dark:text-zinc-400">
        <p className="mb-1 text-xs font-medium text-zinc-700 dark:text-zinc-300">How these colors work together</p>
        <p className="leading-relaxed">
          The {NAMES[type].toLowerCase()} scheme takes #{baseHex} and places it on the color wheel.
          Use the first color for primary actions, the second for secondary UI, and reserve the quieter tones
          for backgrounds and borders so the pairing stays balanced. Lock the colors you like and hit
          shuffle to explore new companions around them.
        </p>
      </div>
    </div>
  );
}