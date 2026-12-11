"use client";

import { useMemo, useState } from "react";
import { generatePalette } from "@/lib/palette-engine";
import { normalizeHex, textContrast } from "@/lib/color";
import { track } from "@/lib/analytics";
import { useCopy } from "@/lib/use-copy";
import { exportPalettePng, exportPaletteJson } from "@/components/tools/export-helpers";

const INDUSTRIES: { key: string; label: string; base: string; blurb: string }[] = [
  { key: "saas", label: "SaaS & software", base: "4F46E5", blurb: "Trustworthy, modern and tech-forward." },
  { key: "startup", label: "Startup", base: "0EA5E9", blurb: "Fresh, ambitious and energetic." },
  { key: "ecommerce", label: "Ecommerce & retail", base: "E11D48", blurb: "Persuasive, shopper-friendly and bold." },
  { key: "healthcare", label: "Healthcare", base: "0F766E", blurb: "Calm, clinical and reassuring." },
  { key: "finance", label: "Finance & banking", base: "0F172A", blurb: "Solid, premium and dependable." },
  { key: "fashion", label: "Fashion & apparel", base: "7C3AED", blurb: "Trendy, aspirational and distinctive." },
  { key: "beauty", label: "Beauty & wellness", base: "DB2777", blurb: "Soft, premium and self-care focused." },
  { key: "food", label: "Food & restaurant", base: "EA580C", blurb: "Warm, appetizing and friendly." },
  { key: "hotel", label: "Hotel & hospitality", base: "B45309", blurb: "Inviting, cozy and high-end." },
  { key: "real-estate", label: "Real estate", base: "1D4ED8", blurb: "Stable, grounded and trustworthy." },
  { key: "education", label: "Education", base: "0284C7", blurb: "Clear, welcoming and structured." },
  { key: "gaming", label: "Gaming & esports", base: "9333EA", blurb: "Bold, immersive and playful." },
  { key: "technology", label: "Technology", base: "2563EB", blurb: "Innovative, precise and future-facing." },
];

const NAMES = ["Vertex", "Orbit", "Lumen", "Harbor", "Aria", "Nimbus", "Kestrel", "Ember", "Solace", "Trove", "Pulse", "Monarch", "Cove"];

export function BrandColorPaletteTool() {
  const [industry, setIndustry] = useState("saas");
  const [brandName, setBrandName] = useState("Vertex");
  const [seed, setSeed] = useState(7);
  const { copied, copy } = useCopy();

  const industryInfo = INDUSTRIES.find((i) => i.key === industry) ?? INDUSTRIES[0];

  const colors = useMemo(() => {
    const p = generatePalette({ mode: "modern", count: 5, base: industryInfo.base, seed });
    return {
      primary: p[0],
      secondary: p[1],
      accent: p[2],
      neutral: p[3],
      deep: p[4],
      text: "111827",
      muted: "6B7280",
      bg: "FFFFFF",
    };
  }, [industryInfo, seed]);

  function regenerate() {
    setSeed(Math.floor(Math.random() * 100000));
    setBrandName(NAMES[Math.floor(Math.random() * NAMES.length)]);
    track("palette_generated", { tool: "brand-color-palette", industry });
  }

  const palette = [
    { key: "Primary", value: colors.primary },
    { key: "Secondary", value: colors.secondary },
    { key: "Accent", value: colors.accent },
    { key: "Neutral", value: colors.neutral },
    { key: "Deep", value: colors.deep },
  ];

  const allHexes = useMemo(
    () => [colors.primary, colors.secondary, colors.accent, colors.neutral, colors.deep],
    [colors],
  );

  const saveUrl = useMemo(() => {
    const params = new URLSearchParams();
    params.set("colors", allHexes.join(","));
    params.set("name", `${brandName} brand palette`);
    return `/create?${params.toString()}`;
  }, [allHexes, brandName]);

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Business type</span>
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            aria-label="Business type"
          >
            {INDUSTRIES.map((i) => (
              <option key={i.key} value={i.key}>
                {i.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Brand name</span>
          <input
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            maxLength={24}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            aria-label="Brand name"
            placeholder="Your brand name"
          />
        </div>

        <button
          type="button"
          onClick={regenerate}
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2 text-sm font-semibold text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 12a8 8 0 0 1 14.9-3M20 12a8 8 0 0 1-14.9 3M18 4v5h-5M6 20v-5h5" /></svg>
          Generate
        </button>
      </div>

      <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500">{industryInfo.blurb}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-700">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-black"
              style={{ background: `#${colors.primary}`, color: textContrast(colors.primary) }}
            >
              {brandName.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <p className="text-sm font-bold text-zinc-900 dark:text-zinc-50">{brandName}</p>
              <p className="text-[11px] text-zinc-400">Wordmark preview</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="rounded-lg px-4 py-2 text-xs font-semibold" style={{ background: `#${colors.primary}`, color: textContrast(colors.primary) }}>
              Primary CTA
            </button>
            <button className="rounded-lg px-4 py-2 text-xs font-semibold" style={{ background: `#${colors.secondary}`, color: textContrast(colors.secondary) }}>
              Secondary
            </button>
            <span className="rounded-full px-3 py-1.5 text-xs font-semibold" style={{ background: `#${colors.accent}`, color: textContrast(colors.accent) }}>
              Sale badge
            </span>
          </div>
          <div className="mt-4 h-2 rounded-full" style={{ background: `#${colors.neutral}` }} />
          <div className="mt-2 h-2 w-3/4 rounded-full" style={{ background: `#${colors.deep}` }} />
          <p className="mt-3 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
            A {industryInfo.label.toLowerCase()} palette led by #{normalizeHex(colors.primary)}, with a supporting
            secondary, an accent for moments of emphasis, and two neutrals for structure.
          </p>
        </div>

        <div className="space-y-2">
          {palette.map((p) => (
            <div key={p.key} className="flex items-center gap-3 rounded-lg border border-zinc-100 px-3 py-2 dark:border-zinc-800">
              <span className="h-7 w-7 shrink-0 rounded-md border border-zinc-200 dark:border-zinc-700" style={{ background: `#${p.value}` }} />
              <span className="w-24 text-xs font-medium text-zinc-600 dark:text-zinc-300">{p.key}</span>
              <span className="font-mono text-xs text-zinc-400">#{p.value}</span>
              <button
                type="button"
                onClick={() => {
                  copy(`#${p.value}`, `${p.key} copied!`);
                  track("color_copied", { format: "hex", tool: "brand-color-palette" });
                }}
                className="ml-auto shrink-0 rounded-md border border-zinc-200 px-2 py-0.5 text-xs text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {copied === `${p.key} copied!` ? "Copied!" : "Copy"}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => exportPalettePng(`${brandName}`, allHexes)}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          PNG
        </button>
        <button
          type="button"
          onClick={() => exportPaletteJson(`${brandName}`, allHexes)}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          JSON
        </button>
        <button
          type="button"
          onClick={() => copy(buildCss(brandName, allHexes), "CSS copied!")}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {copied === "CSS copied!" ? "Copied!" : "Copy CSS"}
        </button>
        <button
          type="button"
          onClick={() => copy(buildCssVars(brandName, allHexes), "Variables copied!")}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {copied === "Variables copied!" ? "Copied!" : "CSS variables"}
        </button>
        <button
          type="button"
          onClick={() => copy(buildTailwind(brandName, allHexes), "Tailwind copied!")}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {copied === "Tailwind copied!" ? "Copied!" : "Tailwind config"}
        </button>
        <button
          type="button"
          onClick={() => exportPaletteSvgLink(allHexes)}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          SVG
        </button>
      </div>

      <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500">
        Save it to the gallery below to publish and share your brand palette.
      </p>
      <a
        href={saveUrl}
        className="mt-1 inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
      >
        <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
        Save & publish
      </a>
    </div>
  );
}

function exportPaletteSvgLink(hexes: string[]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="200" viewBox="0 0 800 200"><g>${hexes
    .map((h, i) => `<rect x="${i * 160}" width="160" height="200" fill="#${h}"/>`)
    .join("")}</g></svg>`;
  const blob = new Blob([svg], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `brand-palette.svg`;
  a.click();
  URL.revokeObjectURL(url);
  track("palette_downloaded", { format: "svg", tool: "brand-color-palette" });
}

function buildCss(name: string, hexes: string[]) {
  return `/* ${name} — generated with Color Palettes */\n${hexes
    .map((hex) => `.color { background: #${normalizeHex(hex)}; }\n/* #${normalizeHex(hex)} */`)
    .join("\n")}`;
}

function buildCssVars(name: string, hexes: string[]) {
  const prefix = name.toLowerCase().replace(/[^a-z0-9]+/g, "_");
  return `:root {\n${hexes.map((hex) => `  --${prefix}: #${normalizeHex(hex)};`).join("\n")}\n}`;
}

function buildTailwind(name: string, hexes: string[]) {
  const key = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return `module.exports = {\n  theme: {\n    extend: {\n      colors: {\n        ${key}: {\n${hexes
        .map((hex) => `          '#${normalizeHex(hex)}',`)
        .join("\n")}\n        },\n      },\n    },\n  },\n}`;
}
