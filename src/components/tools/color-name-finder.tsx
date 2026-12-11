"use client";

import { useMemo, useState } from "react";
import {
  normalizeHex,
  hexToRgb,
  hexToHsl,
  hexToHsv,
  similarColors,
  closestNamedColor,
  textContrast,
  colorDistance,
} from "@/lib/color";
import { NAMED_COLORS, COLOR_FAMILIES } from "@/lib/named-colors";
import { track } from "@/lib/analytics";
import { useCopy } from "@/lib/use-copy";

const NAMED_HEXES = NAMED_COLORS.map((c) => c.hex);

export function ColorNameFinderTool() {
  const [hex, setHex] = useState("FF6B6B");
  const [query, setQuery] = useState("");
  const { copied, copy } = useCopy();

  const resolved = normalizeHex(hex) ?? "FF6B6B";
  const match = closestNamedColor(resolved);
  const matchEntry = NAMED_COLORS.find((c) => c.hex === match.hex);
  const sims = similarColors(resolved, NAMED_HEXES, 8);
  const rgb = hexToRgb(resolved);
  const hsl = hexToHsl(resolved);
  const hsv = hexToHsv(resolved);
  const distance = colorDistance(resolved, match.hex);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const seen = new Set<string>();
    const out: { name: string; slug: string; hex: string; family: string }[] = [];
    for (const c of NAMED_COLORS) {
      if (
        c.name.toLowerCase().includes(q) ||
        c.hex.toLowerCase().includes(q.replace(/^#/, "")) ||
        c.family.includes(q)
      ) {
        if (!seen.has(c.hex)) {
          seen.add(c.hex);
          out.push({ name: c.name, slug: c.name.toLowerCase().replace(/\s+/g, "-"), hex: c.hex, family: c.family });
        }
      }
    }
    return out.slice(0, 16);
  }, [query]);

  const familyCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const c of NAMED_COLORS) counts[c.family] = (counts[c.family] ?? 0) + 1;
    return counts;
  }, []);

  function pick(hexVal: string) {
    setHex(hexVal);
    track("color_selected", { tool: "color-name-finder", target: hexVal });
  }

  function randomize() {
    const r = () => Math.floor(Math.random() * 256).toString(16).padStart(2, "0");
    pick(`${r()}${r()}${r()}`);
    track("tool_used", { tool: "color-name-finder", action: "random" });
  }

  const dataRows = [
    { label: "HEX", value: `#${resolved}`, css: `#${resolved}` },
    { label: "RGB", value: rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : "", css: rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : "" },
    { label: "HSL", value: hsl ? `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` : "", css: hsl ? `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` : "" },
    { label: "HSV", value: hsv ? `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)` : "", css: hsv ? `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)` : "" },
  ];

  const cssSnippet = `/* ${match.name} */\n.bg-brand { background: #${resolved}; }\n.text-brand { color: #${resolved}; }`;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <div className="flex items-center gap-3 rounded-xl border border-zinc-300 bg-white p-3 dark:border-zinc-700 dark:bg-zinc-950">
            <input
              type="color"
              value={`#${resolved}`}
              onChange={(e) => {
                setHex(e.target.value.replace(/^#/, ""));
                track("color_selected", { tool: "color-name-finder", target: "picker" });
              }}
              aria-label="Pick a color"
              className="h-11 w-11 shrink-0 cursor-pointer border-0 bg-transparent p-0"
            />
            <input
              value={`#${hex}`}
              onChange={(e) => setHex(e.target.value.replace(/[^0-9a-fA-F]/g, "").slice(0, 6))}
              className="flex-1 rounded-lg border border-transparent bg-transparent font-mono text-lg text-zinc-900 focus:border-zinc-300 focus:outline-none dark:text-zinc-100"
              aria-label="Color hex"
            />
            <button
              type="button"
              onClick={randomize}
              title="Random color"
              aria-label="Random color"
              className="shrink-0 rounded-lg border border-zinc-200 p-2 text-zinc-500 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800"
            >
              <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 12a8 8 0 0 1 14.9-3M20 12a8 8 0 0 1-14.9 3M18 4v5h-5M6 20v-5h5" /></svg>
            </button>
          </div>
          <p className="mt-2 text-xs text-zinc-400 dark:text-zinc-500">Drag the picker or type a hex code to identify the color name.</p>

          <div className="mt-5 rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-lg font-bold text-zinc-900 dark:text-zinc-50">{match.name}</p>
                <p className="text-sm capitalize text-zinc-500 dark:text-zinc-400">{match.family} · #{match.hex}</p>
              </div>
              <div className="h-12 w-12 rounded-lg border border-zinc-200 dark:border-zinc-700" style={{ background: `#${match.hex}` }} />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              {matchEntry?.blurb ?? `A ${match.family}-family color used widely in web and brand design.`}
            </p>
            <p className="mt-2 text-[11px] text-zinc-400 dark:text-zinc-500">
              ΔE {distance.toFixed(1)} from the closest named color
              {distance < 3 ? " — an exact or near-exact match." : distance < 10 ? " — very close, safe to call it this name." : " — similar, but noticeably different."}
            </p>
            <button
              type="button"
              onClick={() => {
                copy(`#${match.hex}`, "Color copied!");
                track("color_copied", { tool: "color-name-finder" });
              }}
              className="mt-3 rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              {copied === "Color copied!" ? "Copied!" : `Copy #${match.hex}`}
            </button>
          </div>

          <div className="mt-5 grid gap-2">
            {dataRows.map((row) => (
              <div key={row.label} className="flex items-center gap-3 rounded-lg border border-zinc-100 px-3 py-2 dark:border-zinc-800">
                <span className="w-12 shrink-0 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  {row.label}
                </span>
                <code className="flex-1 truncate font-mono text-sm text-zinc-800 dark:text-zinc-200">{row.value}</code>
                <button
                  type="button"
                  onClick={() => {
                    copy(row.css, `${row.label} copied!`);
                    track("color_copied", { format: row.label, tool: "color-name-finder" });
                  }}
                  className="shrink-0 rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  {copied === `${row.label} copied!` ? "Copied!" : "Copy"}
                </button>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl bg-zinc-50 p-3 dark:bg-zinc-950">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                CSS snippet
              </p>
              <button
                type="button"
                onClick={() => {
                  copy(cssSnippet, "CSS snippet copied!");
                  track("color_copied", { format: "css", tool: "color-name-finder" });
                }}
                className="rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {copied === "CSS snippet copied!" ? "Copied!" : "Copy"}
              </button>
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap break-all font-mono text-xs text-zinc-700 dark:text-zinc-300">
              {cssSnippet}
            </pre>
          </div>

          <p className="mt-4 text-xs font-medium text-zinc-500 dark:text-zinc-400">Similar named colors</p>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {sims.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => pick(s)}
                className="group flex flex-col items-center gap-1 rounded-lg border border-zinc-200 p-2 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
              >
                <span
                  className="h-8 w-full rounded-md"
                  style={{ background: `#${s}`, color: textContrast(s) }}
                />
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500">#{s}</span>
                <span className="text-[10px] capitalize text-zinc-500 dark:text-zinc-400">{closestNamedColor(s).name}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search color names, e.g. ocean, blush, forest…"
            className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            aria-label="Search named colors"
          />
          {results.length === 0 ? (
            <div className="mt-4 space-y-2">
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Browse by family</p>
              <div className="flex flex-wrap gap-2">
                {COLOR_FAMILIES.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setQuery(f.key)}
                    className="rounded-full border border-zinc-200 px-3 py-1.5 text-xs capitalize text-zinc-600 hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    {f.label} ({familyCounts[f.key] ?? 0})
                  </button>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-1.5">
                {sims.map((s) => {
                  const n = closestNamedColor(s);
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => pick(s)}
                      className="flex items-center gap-2 rounded-lg border border-zinc-100 px-2 py-1.5 text-left text-xs hover:border-zinc-300 dark:border-zinc-800"
                    >
                      <span className="h-4 w-4 shrink-0 rounded border border-zinc-200 dark:border-zinc-700" style={{ background: `#${s}` }} />
                      <span className="text-zinc-600 dark:text-zinc-300">{n.name}</span>
                      <span className="ml-auto font-mono text-[10px] text-zinc-400">#{s}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-1.5">
              {results.map((r) => (
                <button
                  key={r.slug}
                  type="button"
                  onClick={() => pick(r.hex)}
                  className="flex items-center gap-2 rounded-lg border border-zinc-100 px-2 py-1.5 text-left text-xs hover:border-zinc-300 dark:border-zinc-800"
                >
                  <span className="h-4 w-4 shrink-0 rounded border border-zinc-200 dark:border-zinc-700" style={{ background: `#${r.hex}` }} />
                  <span className="text-zinc-700 dark:text-zinc-300">{r.name}</span>
                  <span className="ml-auto font-mono text-[10px] text-zinc-400">#{r.hex}</span>
                  <span className="text-[10px] capitalize text-zinc-400 dark:text-zinc-500">{r.family}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}