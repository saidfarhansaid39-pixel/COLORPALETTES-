"use client";

import { useMemo, useState } from "react";
import { generatePalette } from "@/lib/palette-engine";
import type { PaletteMode } from "@/lib/palette-engine";
import { normalizeHex, textContrast } from "@/lib/color";
import { track } from "@/lib/analytics";
import { useCopy } from "@/lib/use-copy";
import { exportCssVars, exportTailwind, exportPaletteJson, exportCss } from "@/components/tools/export-helpers";

type Scheme = {
  primary: string;
  secondary: string;
  accent: string;
  bg: string;
  surface: string;
  text: string;
  muted: string;
};

export function ColorSchemeGeneratorTool() {
  const [mode, setMode] = useState<PaletteMode>("modern");
  const [light, setLight] = useState(true);
  const [seed, setSeed] = useState<number>(42);
  const [name, setName] = useState("My scheme");
  const { copied, copy } = useCopy();

  const scheme = useMemo<Scheme>(() => {
    const p = generatePalette({ mode, count: 5, seed });
    const [c0, c1, c2, c3, c4] = p;
    if (light) {
      return {
        primary: c0,
        secondary: c1,
        accent: c2,
        bg: c3,
        surface: c4,
        text: "18181B",
        muted: "71717A",
      };
    }
    return {
      primary: c0,
      secondary: c1,
      accent: c2,
      bg: "09090B",
      surface: "18181B",
      text: "F4F4F5",
      muted: "A1A1AA",
    };
  }, [mode, light, seed]);

  function regenerate() {
    setSeed(Math.floor(Math.random() * 100000));
    track("palette_generated", { mode, count: 5, tool: "color-scheme-generator" });
  }

  const palette = [
    { key: "Primary", value: scheme.primary },
    { key: "Secondary", value: scheme.secondary },
    { key: "Accent", value: scheme.accent },
    { key: "Background", value: scheme.bg },
    { key: "Surface", value: scheme.surface },
    { key: "Text", value: scheme.text },
    { key: "Muted text", value: scheme.muted },
  ];

  const copyCss = () => {
    const lines = palette.map((p) => `  --${p.key.toLowerCase().replace(/\s+/g, "-")}: #${p.value};`).join("\n");
    copy(`:root {\n${lines}\n}`, "CSS variables copied!");
    track("color_copied", { format: "css", tool: "color-scheme-generator" });
  };

  const copyTailwind = () => {
    const lines = palette
      .map((p) => {
        const key = p.key.toLowerCase().replace(/\s+/g, "-");
        return `  '${key}': '#${p.value}',`;
      })
      .join("\n");
    copy(`module.exports = {\n  theme: {\n    extend: {\n      colors: {\n${lines}\n      },\n    },\n  },\n}`, "Tailwind config copied!");
    track("color_copied", { format: "tailwind", tool: "color-scheme-generator" });
  };

  const schemeName = name.trim() || "My scheme";

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Mood</span>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as PaletteMode)}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            aria-label="Scheme mood"
          >
            <option value="modern">Modern</option>
            <option value="aesthetic">Aesthetic</option>
            <option value="minimal">Minimal</option>
            <option value="pastel">Pastel</option>
            <option value="dark">Dark</option>
            <option value="vintage">Vintage</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            placeholder="My scheme"
            aria-label="Scheme name"
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </div>

        <div className="flex gap-1 rounded-lg border border-zinc-300 p-1 dark:border-zinc-700">
          {[
            { v: true, l: "Light" },
            { v: false, l: "Dark" },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              onClick={() => setLight(o.v)}
              aria-pressed={light === o.v}
              className={`rounded-md px-4 py-1.5 text-sm font-medium ${
                light === o.v
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              }`}
            >
              {o.l}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={regenerate}
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2 text-sm font-semibold text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 12a8 8 0 0 1 14.9-3M20 12a8 8 0 0 1-14.9 3M18 4v5h-5M6 20v-5h5" /></svg>
          Generate
        </button>

        <button
          type="button"
          onClick={copyCss}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {copied === "CSS variables copied!" ? "Copied!" : "Copy CSS variables"}
        </button>
        <button
          type="button"
          onClick={copyTailwind}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {copied === "Tailwind config copied!" ? "Copied!" : "Copy Tailwind"}
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div
          className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-700"
          style={{ background: `#${scheme.bg}` }}
        >
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg" style={{ background: `#${scheme.primary}` }} />
            <div>
              <p className="text-sm font-bold" style={{ color: `#${scheme.text}` }}>Brandmark</p>
              <p className="text-[11px]" style={{ color: `#${scheme.muted}` }}>colorpalettes.site</p>
            </div>
            <button
              className="ml-auto rounded-lg px-3 py-1.5 text-xs font-semibold transition-transform hover:scale-105"
              style={{ background: `#${scheme.primary}`, color: textContrast(scheme.primary) }}
            >
              Sign in
            </button>
          </div>
          <p className="mt-4 text-sm font-semibold" style={{ color: `#${scheme.text}` }}>
            A heading in this color scheme
          </p>
          <p className="mt-1 text-xs leading-relaxed" style={{ color: `#${scheme.muted}` }}>
            Body text on the background color, with a muted secondary tone. The scheme is balanced for both
            print and screen use.
          </p>

          <div className="mt-4 rounded-lg p-3" style={{ background: `#${scheme.surface}` }}>
            <p className="text-[11px] font-semibold" style={{ color: `#${scheme.text}` }}>
              Card title on the surface color
            </p>
            <p className="mt-1 text-[10px] leading-relaxed" style={{ color: `#${scheme.muted}` }}>
              Surface panels sit between the background and the foreground, giving cards and modals a subtle lift.
            </p>
            <div className="mt-2 flex gap-2">
              <button
                className="rounded-md px-2.5 py-1 text-[10px] font-semibold transition-transform hover:scale-105"
                style={{ background: `#${scheme.primary}`, color: textContrast(scheme.primary) }}
              >
                Primary
              </button>
              <button
                className="rounded-md px-2.5 py-1 text-[10px] font-semibold transition-transform hover:scale-105"
                style={{ background: `#${scheme.secondary}`, color: textContrast(scheme.secondary) }}
              >
                Secondary
              </button>
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 rounded-md border px-2 py-1" style={{ borderColor: `#${scheme.muted}55` }}>
              <span className="text-[10px]" style={{ color: `#${scheme.muted}` }}>Email</span>
              <span className="ml-auto h-3.5 w-14 rounded bg-current opacity-20" />
              <span className="rounded-md px-1.5 py-0.5 text-[9px] font-bold" style={{ background: `#${scheme.accent}`, color: textContrast(scheme.accent) }}>
                {scheme.accent === "FFFFFF" ? "OK" : "NEW"}
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: `#${scheme.secondary}`, color: textContrast(scheme.secondary) }}>
              Tag
            </span>
            <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ background: `#${scheme.accent}`, color: textContrast(scheme.accent) }}>
              Highlight
            </span>
          </div>
          <div className="mt-4 space-y-2">
            <div className="h-2.5 rounded-full" style={{ background: `#${scheme.primary}` }} />
            <div className="h-2.5 w-2/3 rounded-full" style={{ background: `#${scheme.secondary}` }} />
            <div className="h-2.5 w-1/3 rounded-full" style={{ background: `#${scheme.accent}` }} />
          </div>
        </div>

        <div className="space-y-2">
          {palette.map((p) => (
            <div key={p.key} className="flex items-center gap-3 rounded-lg border border-zinc-100 px-3 py-2 dark:border-zinc-800">
              <span className="h-7 w-7 shrink-0 rounded-md border border-zinc-200 dark:border-zinc-700" style={{ background: `#${p.value}` }} />
              <span className="w-28 text-xs font-medium text-zinc-600 dark:text-zinc-300">{p.key}</span>
              <button
                type="button"
                onClick={() => {
                  copy(`#${p.value}`, `${p.key} copied!`);
                  track("color_copied", { format: "hex", tool: "color-scheme-generator" });
                }}
                className="ml-auto shrink-0 rounded-md border border-zinc-200 px-2 py-0.5 font-mono text-xs text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {copied === `${p.key} copied!` ? "Copied!" : `#${p.value}`}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex h-4 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
        {palette.map((p) => (
          <div key={p.key} className="flex-1" style={{ background: `#${p.value}` }} title={p.key} />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(
          [
            { label: "CSS file", fn: () => exportCss(schemeName, palette.map((p) => p.value)) },
            { label: "CSS vars file", fn: () => exportCssVars(schemeName, palette.map((p) => p.value)) },
            { label: "Tailwind config", fn: () => exportTailwind(schemeName, palette.map((p) => p.value)) },
            { label: "JSON", fn: () => exportPaletteJson(schemeName, palette.map((p) => p.value)) },
          ] as const
        ).map((btn) => (
          <button
            key={btn.label}
            type="button"
            onClick={() => {
              btn.fn();
              track("palette_downloaded", { format: btn.label.toLowerCase(), tool: "color-scheme-generator" });
            }}
            className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {btn.label}
          </button>
        ))}
      </div>

      <p className="mt-3 text-xs text-zinc-400 dark:text-zinc-500">
        Every scheme pairs a dominant {normalizeHex(scheme.primary)} with the rest derived from a single generated
        palette — use the copied variables straight in your CSS-in-JS or Tailwind setup, or download the files
        under your own scheme name.
      </p>
    </div>
  );
}