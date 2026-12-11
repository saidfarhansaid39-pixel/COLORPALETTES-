"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  generatePalette,
  generateSimilar,
  PALETTE_MODES,
  PALETTE_COUNTS,
  type PaletteMode,
} from "@/lib/palette-engine";
import {
  normalizeHex,
  hexToRgb,
  hexToHsl,
  hexToHsv,
  hexToCmyk,
  closestNamedColor,
  textContrast,
  relativeLuminance,
  contrastRatio,
} from "@/lib/color";
import { track } from "@/lib/analytics";
import { useCopy } from "@/lib/use-copy";
import {
  exportPaletteSvg,
  exportPalettePng,
  exportPaletteJson,
} from "@/components/tools/export-helpers";

const DEFAULT_MODE: PaletteMode = "harmonious";

function clampRatio(n: number) {
  return Number(n.toFixed(2));
}

export function PaletteGeneratorTool() {
  return (
    <Suspense fallback={null}>
      <PaletteGeneratorToolInner />
    </Suspense>
  );
}

function PaletteGeneratorToolInner() {
  const urlParams = useSearchParams();
  const initialColors = useMemo(() => {
    const raw = urlParams.get("colors");
    if (!raw) return undefined;
    const parsed = raw
      .split(",")
      .map((c) => normalizeHex(c.trim()))
      .filter((c): c is string => Boolean(c))
      .slice(0, 8);
    return parsed.length >= 2 ? parsed : undefined;
  }, [urlParams]);

  const [colors, setColors] = useState<string[]>(() =>
    initialColors ?? generatePalette({ mode: DEFAULT_MODE, count: 4, seed: 7 }),
  );
  const [mode, setMode] = useState<PaletteMode>(DEFAULT_MODE);
  const [base, setBase] = useState<string>("");
  const [locked, setLocked] = useState<boolean[]>(
    () => initialColors?.map(() => true) ?? [false, false, false, false],
  );
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [variations, setVariations] = useState<string[][]>(() =>
    generateSimilar(
      initialColors ?? generatePalette({ mode: DEFAULT_MODE, count: 4, seed: 7 }),
      4,
    ),
  );
  const { copied, copy } = useCopy();

  function regenerate() {
    const result = generatePalette({
      mode,
      count: colors.length,
      base: base || undefined,
    });
    setColors((prev) => prev.map((c, i) => (locked[i] ? c : result[i] ?? c)));
    setVariations(generateSimilar(result, 4));
    track("palette_generated", { mode, count: colors.length });
  }

  function makeVariation() {
    const result = generateSimilar(colors, 1)[0];
    setColors(result);
    setVariations(generateSimilar(result, 4));
    track("palette_generated", { mode, count: colors.length, variation: "true" });
  }

  function setCount(n: number) {
    setColors((prev) => {
      const result = generatePalette({ mode, count: n, base: base || undefined });
      const next = Array.from({ length: n }, (_, i) =>
        i < prev.length && locked[i] ? prev[i] : result[i] ?? "#CCCCCC",
      );
      return next;
    });
    setLocked((prev) => Array.from({ length: n }, (_, i) => prev[i] ?? false));
    track("palette_generated", { mode, count: n });
  }

  function toggleLock(i: number) {
    setLocked((prev) => prev.map((l, idx) => (idx === i ? !l : l)));
  }

  function move(from: number, to: number) {
    setColors((prev) => {
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
    setLocked((prev) => {
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  }

  function addColor() {
    setColors((prev) => [...prev, "#9CA3AF"]);
    setLocked((prev) => [...prev, false]);
  }

  function editColor(i: number, value: string) {
    setColors((prev) =>
      prev.map((c, idx) => (idx === i ? normalizeHex(value) ?? c : c)),
    );
  }

  function copyAll() {
    const text = colors.map((c) => `#${c}`).join(", ");
    copy(text, "Palette copied!");
    track("color_copied", { format: "all" });
  }

  // Keyboard: Space = generate, C = copy all, S = save, R = random mode
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      )
        return;
      const k = e.key.toLowerCase();
      if (e.key === " ") {
        e.preventDefault();
        regenerate();
      } else if (k === "c") {
        copyAll();
      } else if (k === "r") {
        const random = PALETTE_MODES.find((m) => m.key === "random");
        setMode(random?.key ?? "harmonious");
        regenerate();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [colors.length, mode, base, locked]);

  const saveUrl = useMemo(() => {
    const params = new URLSearchParams();
    params.set("colors", colors.join(","));
    params.set("name", `My ${mode} palette`);
    return `/create?${params.toString()}`;
  }, [colors, mode]);

  const blackContrastCount = useMemo(
    () =>
      colors.filter((c) => clampRatio(contrastRatio(c, "000000")) >= 4.5).length,
    [colors],
  );

  const baseColor = base || colors[0];

  return (
    <div className="space-y-6">
      {/* Palette — the hero */}
      <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-b border-zinc-100 px-4 py-4 sm:px-6 dark:border-zinc-800">
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <h2 className="font-display text-xl font-medium text-zinc-900 sm:text-2xl dark:text-zinc-100">
                {mode} palette
              </h2>
              <span className="hidden text-xs text-zinc-400 sm:inline dark:text-zinc-500">
                {colors.length} colors
              </span>
            </div>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              {PALETTE_MODES.find((m) => m.key === mode)?.hint ?? "Generate on demand"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={regenerate}
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-zinc-700 active:scale-95 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white"
            >
              <svg aria-hidden width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 12a8 8 0 0 1 14.9-3M20 12a8 8 0 0 1-14.9 3M18 4v5h-5M6 20v-5h5" />
              </svg>
              Generate
              <kbd className="hidden rounded bg-white/15 px-1.5 py-0.5 font-mono-codes text-[10px] sm:inline dark:bg-zinc-900/20">Space</kbd>
            </button>
            <button
              type="button"
              onClick={copyAll}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-all hover:border-zinc-500 hover:bg-zinc-50 active:scale-95 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {copied === "Palette copied!" ? "Copied!" : "Copy hex codes"}
              <kbd className="hidden rounded border border-zinc-300 px-1.5 py-0.5 font-mono-codes text-[10px] sm:inline dark:border-zinc-600">C</kbd>
            </button>
            <Link
              href={saveUrl}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-all hover:border-zinc-500 hover:bg-zinc-50 active:scale-95 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
              Save
              <kbd className="hidden rounded border border-zinc-300 px-1.5 py-0.5 font-mono-codes text-[10px] sm:inline dark:border-zinc-600">S</kbd>
            </Link>
          </div>
        </div>

        {/* Large dominant swatches */}
        <div
          className={`grid ${colors.length <= 4 ? "sm:grid-cols-4" : colors.length <= 6 ? "sm:grid-cols-3" : "sm:grid-cols-4"} grid-cols-2`}
        >
          {colors.map((hex, i) => {
            const rgb = hexToRgb(hex);
            const fg = textContrast(hex);
            const lum = relativeLuminance(hex);
            const name = closestNamedColor(hex).name;
            const tone = lum > 0.5 ? "light" : "dark";
            return (
              <div
                key={`${hex}-${i}`}
                draggable
                onDragStart={() => setDragIndex(i)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIndex !== null && dragIndex !== i) move(dragIndex, i);
                  setDragIndex(null);
                }}
                onDragEnd={() => setDragIndex(null)}
                className={`group relative flex min-h-[220px] flex-col justify-between overflow-hidden p-4 transition-all sm:p-5 ${
                  dragIndex === i ? "opacity-50" : ""
                } ${i > 0 ? "border-l border-white/20 dark:border-white/10" : ""}`}
                style={{ backgroundColor: `#${hex}` }}
              >
                <label
                  className="absolute inset-0 cursor-pointer"
                  aria-label={`Edit color ${i + 1}`}
                >
                  <input
                    type="color"
                    value={`#${hex}`}
                    onChange={(e) => editColor(i, e.target.value)}
                    aria-label={`Edit color ${i + 1}`}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                </label>

                <div className="relative z-10 flex items-start justify-between gap-2">
                  <span
                    className="font-mono-codes text-xs font-semibold opacity-80"
                    style={{ color: fg }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        copy(`#${hex}`, `#${hex} copied!`);
                        track("color_copied", { format: "hex" });
                      }}
                      aria-label={`Copy color ${i + 1}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/10 text-sm backdrop-blur-sm transition-colors hover:bg-black/20"
                      style={{ color: fg }}
                    >
                      {copied === `#${hex} copied!` ? (
                        <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      ) : (
                        <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                        </svg>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleLock(i)}
                      aria-pressed={locked[i]}
                      aria-label={locked[i] ? `Unlock color ${i + 1}` : `Lock color ${i + 1}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/10 backdrop-blur-sm transition-colors hover:bg-black/20"
                      style={{ color: fg }}
                    >
                      {locked[i] ? (
                        <svg aria-hidden width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5zm3 8H9V7a3 3 0 1 1 6 0v3z" />
                        </svg>
                      ) : (
                        <svg aria-hidden width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                          <path d="M7 11V7a5 5 0 0 1 9.9-1" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                <div className="relative z-10 space-y-0.5">
                  <p className="font-mono-codes text-xl font-semibold tracking-tight sm:text-2xl" style={{ color: fg }}>
                    #{hex}
                  </p>
                  <p className="truncate text-xs font-medium uppercase tracking-wider opacity-80" style={{ color: fg }}>
                    {name}
                  </p>
                  <p className="font-mono-codes text-[11px] opacity-70 sm:text-xs" style={{ color: fg }}>
                    {rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : ""}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 pt-1.5">
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide backdrop-blur-sm"
                      style={{ backgroundColor: `${fg}1f`, color: fg }}
                    >
                      {tone}
                    </span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide backdrop-blur-sm"
                      style={{ backgroundColor: `${fg}1f`, color: fg }}
                    >
                      lum {lum.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="grid gap-6 lg:grid-cols-[1fr_auto]">
        <div className="space-y-5">
          {/* Mode picker */}
          <div>
            <p className="eyebrow mb-2.5 text-zinc-500 dark:text-zinc-400">Palette style</p>
            <div className="flex flex-wrap gap-1.5">
              {PALETTE_MODES.map((m) => (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => {
                    setMode(m.key);
                    track("tool_used", { mode: m.key });
                  }}
                  aria-pressed={mode === m.key}
                  title={m.hint}
                  className={`rounded-full px-3.5 py-1.5 text-sm transition-all active:scale-95 ${
                    mode === m.key
                      ? "bg-zinc-900 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-900"
                      : "border border-zinc-300 text-zinc-700 hover:border-zinc-500 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-4">
            <div>
              <p className="eyebrow mb-2 text-zinc-500 dark:text-zinc-400">Colors</p>
              <div className="flex gap-1 rounded-full border border-zinc-300 p-1 dark:border-zinc-700">
                {PALETTE_COUNTS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setCount(n)}
                    aria-pressed={colors.length === n}
                    className={`h-8 w-9 rounded-full text-sm font-medium transition-colors ${
                      colors.length === n
                        ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                        : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="eyebrow mb-2 text-zinc-500 dark:text-zinc-400">From color</p>
              <span className="flex items-center gap-2 rounded-full border border-zinc-300 px-3 py-1.5 dark:border-zinc-700">
                <input
                  type="color"
                  value={`#${baseColor}`}
                  onChange={(e) => setBase(e.target.value.replace(/^#/, ""))}
                  aria-label="Base color"
                  className="h-7 w-9 cursor-pointer border-0 bg-transparent p-0"
                />
                <span className="font-mono-codes text-sm text-zinc-700 dark:text-zinc-300">#{baseColor}</span>
              </span>
            </div>

            <div>
              <p className="eyebrow mb-2 text-zinc-500 dark:text-zinc-400">Reorder & edit</p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={addColor}
                  disabled={colors.length >= 8}
                  className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-zinc-400 px-3.5 py-2 text-sm font-medium text-zinc-600 transition-colors hover:border-zinc-600 disabled:opacity-40 dark:border-zinc-600 dark:text-zinc-400"
                >
                  <svg aria-hidden width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  Add color ({colors.length}/8)
                </button>
                <button
                  type="button"
                  onClick={() => makeVariation()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-500 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  <svg aria-hidden width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 12a8 8 0 1 1-2.34-5.66" />
                    <path d="M20 4v4h-4" />
                  </svg>
                  Similar variation
                </button>
              </div>
            </div>

            <div className="ml-auto">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setExportOpen((o) => !o)}
                  aria-haspopup="menu"
                  aria-expanded={exportOpen}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-all hover:border-zinc-500 hover:bg-zinc-50 active:scale-95 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                  </svg>
                  Export
                </button>
                {exportOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 z-20 mt-2 w-60 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-lg dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    {[
                      { label: "Download PNG", fn: () => exportPalettePng(`Palette`, colors) },
                      { label: "Download SVG", fn: () => exportPaletteSvg(`Palette`, colors) },
                      { label: "Download JSON", fn: () => exportPaletteJson(`Palette`, colors) },
                      { label: "Copy CSS", fn: () => copy(cssText(colors), "CSS copied!") },
                      { label: "Copy CSS variables", fn: () => copy(cssVarsText(colors), "Variables copied!") },
                      { label: "Copy Tailwind config", fn: () => copy(tailwindText(colors), "Tailwind copied!") },
                    ].map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setExportOpen(false);
                          item.fn();
                          if (item.label.startsWith("Download")) track("palette_downloaded", { format: item.label });
                        }}
                        className="block w-full rounded-lg px-3 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Variations */}
      <div>
        <div className="mb-2.5 flex items-baseline justify-between">
          <p className="eyebrow text-zinc-500 dark:text-zinc-400">More like this</p>
          <p className="text-xs text-zinc-400 dark:text-zinc-500">Click a variation to adopt it</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {variations.map((v, vi) => (
            <button
              key={vi}
              type="button"
              onClick={() => {
                setColors(v);
                setVariations(generateSimilar(v, 4));
                track("palette_generated", { mode, count: v.length, variation: "true" });
              }}
              className="group overflow-hidden rounded-xl border border-zinc-200 text-left transition-all hover:border-zinc-400 hover:shadow-sm active:scale-[0.98] dark:border-zinc-800 dark:hover:border-zinc-600"
              aria-label={`Use variation ${vi + 1}`}
            >
              <div className="flex h-16 w-full">
                {v.map((c, ci) => (
                  <div
                    key={ci}
                    className="h-full flex-1 transition-all group-hover:flex-[1.3]"
                    style={{ backgroundColor: `#${c}` }}
                  />
                ))}
              </div>
              <p className="px-3 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Variation {vi + 1}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Color intelligence */}
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mb-4 flex items-baseline justify-between">
          <h3 className="font-display text-lg font-medium text-zinc-900 dark:text-zinc-100">
            Color intelligence
          </h3>
          <span className="text-xs text-zinc-400 dark:text-zinc-500">WCAG AA/AAA contrast vs. palette background</span>
        </div>
        <div className="grid gap-x-6 gap-y-4 md:grid-cols-2">
          {colors.map((hex, i) => {
            const rgb = hexToRgb(hex);
            const hsl = hexToHsl(hex);
            const hsv = hexToHsv(hex);
            const cmyk = hexToCmyk(hex);
            const lum = relativeLuminance(hex);
            const onWhite = clampRatio(contrastRatio(hex, "FFFFFF"));
            const aaWhite = onWhite >= 4.5;
            return (
              <div
                key={`${hex}-${i}`}
                className="flex gap-4 rounded-xl border border-zinc-100 p-4 dark:border-zinc-800"
              >
                <div
                  className="h-16 w-16 shrink-0 rounded-lg border border-zinc-200 dark:border-zinc-700"
                  style={{ backgroundColor: `#${hex}` }}
                  aria-hidden
                />
                <div className="min-w-0 flex-1">
                  <p className="font-mono-codes text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    #{hex}
                    <span className="ml-2 text-xs font-medium normal-case text-zinc-500 dark:text-zinc-400">
                      {closestNamedColor(hex).name}
                    </span>
                  </p>
                  <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-zinc-500 sm:grid-cols-3 dark:text-zinc-400">
                    {rgb && <div><dt className="sr-only">RGB</dt><dd className="font-mono-codes">RGB {rgb.r} {rgb.g} {rgb.b}</dd></div>}
                    {hsl && <div><dt className="sr-only">HSL</dt><dd className="font-mono-codes">HSL {Math.round(hsl.h)} {Math.round(hsl.s)}% {Math.round(hsl.l)}%</dd></div>}
                    {hsv && <div><dt className="sr-only">HSV</dt><dd className="font-mono-codes">HSV {Math.round(hsv.h)} {Math.round(hsv.s)}% {Math.round(hsv.v)}%</dd></div>}
                    {cmyk && <div><dt className="sr-only">CMYK</dt><dd className="font-mono-codes">CMYK {cmyk.c} {cmyk.m} {cmyk.y} {cmyk.k}</dd></div>}
                    <div><dt className="sr-only">Luminance</dt><dd className="font-mono-codes">Lum {lum.toFixed(2)}</dd></div>
                    <div><dt className="sr-only">Contrast</dt><dd className="font-mono-codes">vs #FFF {onWhite} {aaWhite ? "AA" : ""}</dd></div>
                  </dl>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-zinc-400 dark:text-zinc-500">
          Tip: drag swatches to reorder. Lock a color to keep it while you regenerate. {blackContrastCount >= colors.length / 2 ? "Black" : "White"} gives the strongest text contrast across this palette.
        </p>
      </div>
    </div>
  );
}

function cssText(hexes: string[]) {
  return `background: ${hexes.map((h) => `#${h}`).join(", ")};`;
}

function cssVarsText(hexes: string[]) {
  return `:root {\n${hexes.map((h, i) => `  --color-${i + 1}: #${h};`).join("\n")}\n}`;
}

function tailwindText(hexes: string[]) {
  return `module.exports = {\n  theme: {\n    extend: {\n      colors: {\n        palette: {\n${hexes.map((h, i) => `          ${i + 1}: '#${h}',`).join("\n")}\n        },\n      },\n    },\n  },\n}`;
}
