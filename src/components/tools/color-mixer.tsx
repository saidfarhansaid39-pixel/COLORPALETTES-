"use client";

import { useMemo, useState } from "react";
import {
  normalizeHex,
  hexToRgb,
  mixHexes,
  closestNamedColor,
  textContrast,
} from "@/lib/color";
import type { MixMode } from "@/lib/color";
import { track } from "@/lib/analytics";
import { useCopy } from "@/lib/use-copy";
import { exportPaletteJson, exportCss } from "@/components/tools/export-helpers";

const PICKER_A = ["F72585", "E63946", "2A9D8F", "4F46E5", "EA580C"];
const PICKER_B = ["4D96FF", "F4A261", "8B5CF6", "10B981", "0F172A"];

export function ColorMixerTool() {
  const [colorA, setColorA] = useState("F72585");
  const [colorB, setColorB] = useState("4D96FF");
  const [steps, setSteps] = useState(10);
  const [mode, setMode] = useState<MixMode>("lab");
  const [ratio, setRatio] = useState(50);
  const [reversed, setReversed] = useState(false);
  const { copied, copy } = useCopy();

  const a = normalizeHex(colorA) ?? "F72585";
  const b = normalizeHex(colorB) ?? "4D96FF";

  const mix = useMemo(() => {
    const list: { hex: string; rgb: { r: number; g: number; b: number } | null; name: string }[] = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const hex = mixHexes(a, b, t, mode);
      list.push({ hex, rgb: hexToRgb(hex), name: closestNamedColor(hex).name });
    }
    return list;
  }, [a, b, steps, mode]);

  const blendAtRatio = useMemo(
    () => mixHexes(a, b, ratio / 100, mode),
    [a, b, ratio, mode],
  );
  const blendName = closestNamedColor(blendAtRatio).name;

  function regenerate() {
    setColorA(PICKER_A[Math.floor(Math.random() * PICKER_A.length)]);
    setColorB(PICKER_B[Math.floor(Math.random() * PICKER_B.length)]);
    track("tool_used", { tool: "color-mixer", action: "regenerate" });
  }

  function swap() {
    setColorA(b);
    setColorB(a);
    setRatio(100 - ratio);
    track("tool_used", { tool: "color-mixer", action: "swap" });
  }

  const visible = reversed ? [...mix].reverse() : mix;

  function copyAll() {
    copy(visible.map((m) => `#${m.hex}`).join(", "), "All colors copied!");
    track("color_copied", { format: "all", tool: "color-mixer" });
  }

  const cssText = `/* ${mode.toUpperCase()} mix of #${a} and #${b} */\n${visible
    .map((m) => `  --mix: #${m.hex}; /* ${closestNamedColor(m.hex).name} */`)
    .join("\n")}`;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
      <div className="flex flex-wrap items-end gap-4">
        <ColorInput label="Color A" value={colorA} onChange={setColorA} />
        <button
          type="button"
          onClick={swap}
          aria-label="Swap colors"
          title="Swap colors"
          className="pb-2.5 text-zinc-400 transition-transform hover:rotate-180 hover:text-zinc-700 dark:hover:text-zinc-200"
        >
          <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 16V4M7 4 3 8M7 4l4 4M17 8v12M17 20l4-4M17 20l-4-4" /></svg>
        </button>
        <ColorInput label="Color B" value={colorB} onChange={setColorB} />
        <button
          type="button"
          onClick={regenerate}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 12a8 8 0 0 1 14.9-3M20 12a8 8 0 0 1-14.9 3M18 4v5h-5M6 20v-5h5" /></svg>
          Shuffle
        </button>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Steps</span>
          <div className="flex gap-1 rounded-lg border border-zinc-300 p-1 dark:border-zinc-700">
            {[10, 20, 50].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setSteps(n)}
                aria-pressed={steps === n}
                className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                  steps === n
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Mix model</span>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as MixMode)}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
            aria-label="Mixing model"
          >
            <option value="rgb">RGB (simple)</option>
            <option value="hsl">HSL (brightness)</option>
            <option value="lab">LAB (perceptual)</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Direction</span>
          <div className="flex gap-1 rounded-lg border border-zinc-300 p-1 dark:border-zinc-700">
            {[
              { v: false, l: "A → B" },
              { v: true, l: "B → A" },
            ].map((o) => (
              <button
                key={o.l}
                type="button"
                onClick={() => setReversed(o.v)}
                aria-pressed={reversed === o.v}
                className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                  reversed === o.v
                    ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                }`}
              >
                {o.l}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <div className="flex items-center justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <span>#{a}</span>
            <span className="tabular-nums">Mix ratio: {ratio}% B</span>
            <span>#{b}</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={ratio}
            onChange={(e) => setRatio(Number(e.target.value))}
            aria-label="Mix ratio"
            className="mt-1 h-3 w-full cursor-pointer appearance-none rounded-full"
            style={{
              background: `linear-gradient(to right, #${a}, ${mixHexes(a, b, 0.5, mode)}, #${b})`,
            }}
          />
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-zinc-200 p-2 dark:border-zinc-700">
          <span className="h-9 w-9 rounded-lg border border-zinc-200 dark:border-zinc-700" style={{ background: `#${blendAtRatio}` }} />
          <div>
            <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{blendName}</p>
            <p className="font-mono text-[11px] text-zinc-400">#{blendAtRatio}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              copy(`#${blendAtRatio}`, "#blend copied!");
              track("color_copied", { format: "hex", tool: "color-mixer" });
            }}
            className="ml-1 rounded-md border border-zinc-200 px-2 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {copied === "#blend copied!" ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      <div className="mt-6 flex h-14 w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
        {visible.map((m, i) => (
          <div key={i} className="flex-1" style={{ background: `#${m.hex}` }} title={`#${m.hex}`} />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={copyAll}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {copied === "All colors copied!" ? "Copied!" : "Copy all"}
        </button>
        <button
          type="button"
          onClick={() => {
            exportPaletteJson(`${mode.toUpperCase()} mix`, visible.map((m) => m.hex));
            track("palette_downloaded", { format: "json", tool: "color-mixer" });
          }}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          JSON
        </button>
        <button
          type="button"
          onClick={() => {
            exportCss(`${mode.toUpperCase()} mix`, visible.map((m) => m.hex));
            track("palette_downloaded", { format: "css", tool: "color-mixer" });
          }}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          CSS
        </button>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-zinc-200 text-left text-xs uppercase tracking-wide text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              <th className="py-2 pr-3 font-medium">#</th>
              <th className="py-2 pr-3 font-medium">Color</th>
              <th className="py-2 pr-3 font-medium">HEX</th>
              <th className="py-2 pr-3 font-medium">RGB</th>
              <th className="py-2 font-medium">Name</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((m, i) => (
              <tr key={i} className="border-b border-zinc-100 dark:border-zinc-800">
                <td className="py-1.5 pr-3 tabular-nums text-zinc-400">{i}</td>
                <td className="py-1.5 pr-3">
                  <button
                    type="button"
                    onClick={() => {
                      copy(`#${m.hex}`, `#${m.hex} copied!`);
                      track("color_copied", { tool: "color-mixer" });
                    }}
                    className="h-6 w-10 rounded border border-zinc-200 dark:border-zinc-700"
                    style={{ background: `#${m.hex}` }}
                    aria-label={`Copy #${m.hex}`}
                  />
                </td>
                <td className="py-1.5 pr-3 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                  {copied === `#${m.hex} copied!` ? "Copied!" : `#${m.hex}`}
                </td>
                <td className="py-1.5 pr-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {m.rgb ? `${m.rgb.r}, ${m.rgb.g}, ${m.rgb.b}` : ""}
                </td>
                <td className="py-1.5 text-xs text-zinc-600 dark:text-zinc-300">{m.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 grid gap-3 text-sm text-zinc-600 dark:text-zinc-300 sm:grid-cols-3">
        <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950">
          <p className="font-semibold text-zinc-900 dark:text-zinc-100">RGB mixing</p>
          <p className="mt-1 text-xs leading-relaxed">Interpolates each red, green and blue channel linearly. Simple, but midpoints can pass through muddy desaturated colors.</p>
        </div>
        <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950">
          <p className="font-semibold text-zinc-900 dark:text-zinc-100">HSL mixing</p>
          <p className="mt-1 text-xs leading-relaxed">Blends hue, saturation and lightness, preserving perceived brightness and avoiding muddy greys in most cases.</p>
        </div>
        <div className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950">
          <p className="font-semibold text-zinc-900 dark:text-zinc-100">LAB mixing</p>
          <p className="mt-1 text-xs leading-relaxed">Blends in perceptual color space (CIELAB), giving visually even steps — the closest digital match to mixing physical paints.</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2 text-xs text-zinc-400 dark:text-zinc-500">
        <span style={{ color: textContrast(a) }} className="rounded-full bg-zinc-900 px-2.5 py-1">
          A = #{a}
        </span>
        <span className="rounded-full bg-zinc-100 px-2.5 py-1 dark:bg-zinc-800">
          {steps} intermediates
        </span>
        <span className="rounded-full bg-zinc-100 px-2.5 py-1 dark:bg-zinc-800">
          {ratio}% toward B
        </span>
        <span style={{ color: textContrast(b) }} className="rounded-full bg-zinc-900 px-2.5 py-1">
          B = #{b}
        </span>
      </div>

      <div className="mt-4 rounded-xl bg-zinc-50 p-3 dark:bg-zinc-950">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          CSS variables
        </p>
        <pre className="overflow-x-auto whitespace-pre-wrap break-all font-mono text-xs text-zinc-700 dark:text-zinc-300">
          {cssText}
        </pre>
      </div>
    </div>
  );
}

function ColorInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const hex = normalizeHex(value) ?? "000000";
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{label}</span>
      <span className="flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-2.5 py-1.5 dark:border-zinc-700 dark:bg-zinc-950">
        <input
          type="color"
          value={`#${hex}`}
          onChange={(e) => onChange(e.target.value.replace(/^#/, ""))}
          aria-label={label}
          className="h-7 w-9 cursor-pointer border-0 bg-transparent p-0"
        />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={6}
          className="w-20 rounded border border-transparent bg-transparent text-sm tabular-nums text-zinc-800 focus:border-zinc-300 focus:outline-none dark:text-zinc-200"
          aria-label={`${label} hex`}
        />
      </span>
    </div>
  );
}