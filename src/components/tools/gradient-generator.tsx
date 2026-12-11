"use client";

import { useMemo, useState } from "react";
import { normalizeHex } from "@/lib/color";
import { track } from "@/lib/analytics";
import { useCopy } from "@/lib/use-copy";
import { exportGradientPng } from "@/components/tools/export-helpers";

type GradientType = "linear" | "radial" | "conic";

type Stop = { hex: string; pos: number };

const PRESETS: { name: string; stops: Stop[] }[] = [
  { name: "Sunset", stops: [{ hex: "F72585", pos: 0 }, { hex: "FF9E00", pos: 100 }] },
  { name: "Ocean", stops: [{ hex: "00B4D8", pos: 0 }, { hex: "03045E", pos: 100 }] },
  { name: "Forest", stops: [{ hex: "2D6A4F", pos: 0 }, { hex: "D8F3DC", pos: 100 }] },
  { name: "Lavender", stops: [{ hex: "7C3AED", pos: 0 }, { hex: "F0ABFC", pos: 100 }] },
  { name: "Candy", stops: [{ hex: "FF006E", pos: 0 }, { hex: "FFBE0B", pos: 50 }, { hex: "FB5607", pos: 100 }] },
  { name: "Midnight", stops: [{ hex: "0F172A", pos: 0 }, { hex: "334155", pos: 50 }, { hex: "0EA5E9", pos: 100 }] },
];

const fallback = (s: string) => normalizeHex(s) ?? "EE0979";

export function GradientGeneratorTool() {
  const [type, setType] = useState<GradientType>("linear");
  const [angle, setAngle] = useState(135);
  const [repeat, setRepeat] = useState(false);
  const [stops, setStops] = useState<Stop[]>([
    { hex: "EE0979", pos: 0 },
    { hex: "FF6A00", pos: 100 },
  ]);
  const { copied, copy } = useCopy();

  const css = useMemo(() => {
    const parts = stops
      .map((s) => `#${fallback(s.hex)} ${s.pos}%`)
      .join(", ");
    const prefix = repeat ? "repeating-" : "";
    if (type === "linear") return `${prefix}linear-gradient(${angle}deg, ${parts})`;
    if (type === "radial") return `${prefix}radial-gradient(circle, ${parts})`;
    return `${prefix}conic-gradient(from ${angle}deg, ${parts})`;
  }, [type, angle, repeat, stops]);

  const preview = css;

  function addStop() {
    if (stops.length >= 6) return;
    const last = stops[stops.length - 1];
    const prev = stops[stops.length - 2] ?? { pos: 0 };
    const pos = Math.min(100, Math.round((last.pos + prev.pos) / 2));
    setStops((prevStops) => [...prevStops, { hex: last.hex, pos }].sort((a, b) => a.pos - b.pos));
  }

  function removeStop(i: number) {
    if (stops.length <= 2) return;
    setStops((prev) => prev.filter((_, idx) => idx !== i));
  }

  function updateStop(i: number, patch: Partial<Stop>) {
    setStops((prev) =>
      prev.map((s, idx) => (idx === i ? { ...s, ...patch } : s)).sort((a, b) => a.pos - b.pos),
    );
  }

  function randomize() {
    const r = () => Math.floor(Math.random() * 256).toString(16).padStart(2, "0");
    const count = 2 + Math.floor(Math.random() * 3);
    const stopsList: Stop[] = Array.from({ length: count }, (_, i) => ({
      hex: `${r()}${r()}${r()}`,
      pos: Math.round((i / (count - 1)) * 100),
    }));
    setStops(stopsList);
    setAngle(Math.floor(Math.random() * 361));
    track("gradient_generated", { type: "random" });
  }

  const tailwindClass = `bg-[${css}]`;

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-lg transition-shadow duration-300 hover:shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 sm:p-8">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex gap-1 rounded-lg border border-zinc-300 p-1 dark:border-zinc-700">
          {(["linear", "radial", "conic"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              aria-pressed={type === t}
              className={`rounded-md px-4 py-1.5 text-sm font-medium capitalize ${
                type === t
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {type !== "radial" && (
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              {type === "conic" ? "Start angle" : "Angle"}: {angle}°
            </span>
            <input
              type="range"
              min={0}
              max={360}
              value={angle}
              onChange={(e) => setAngle(Number(e.target.value))}
              aria-label="Gradient angle"
              className="h-3 w-40 cursor-pointer appearance-none rounded-full bg-zinc-200 dark:bg-zinc-700"
            />
          </div>
        )}

        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
          <input
            type="checkbox"
            checked={repeat}
            onChange={(e) => setRepeat(e.target.checked)}
            className="h-4 w-4 rounded border-zinc-300 accent-zinc-900 dark:accent-zinc-100"
          />
          Repeat
        </label>

        <button
          type="button"
          onClick={randomize}
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 12a8 8 0 0 1 14.9-3M20 12a8 8 0 0 1-14.9 3M18 4v5h-5M6 20v-5h5" /></svg>
          Random
        </button>

        <button
          type="button"
          onClick={() => {
            copy(css, "CSS copied!");
            track("gradient_generated", { type });
          }}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {copied === "CSS copied!" ? "Copied!" : "Copy CSS"}
        </button>
        <button
          type="button"
          onClick={() => {
            copy(tailwindClass, "Tailwind copied!");
            track("gradient_generated", { type: "tailwind" });
          }}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          {copied === "Tailwind copied!" ? "Copied!" : "Copy Tailwind"}
        </button>
        <button
          type="button"
          onClick={() => {
            exportGradientPng(css, "Gradient");
            track("palette_downloaded", { format: "png", tool: "gradient-generator" });
          }}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Download PNG
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {stops.map((stop, i) => (
          <div key={i} className="flex items-center gap-2 rounded-xl border border-zinc-200 p-2 dark:border-zinc-700">
            <span className="text-xs font-semibold text-zinc-400">{i + 1}</span>
            <input
              type="color"
              value={`#${fallback(stop.hex)}`}
              onChange={(e) => updateStop(i, { hex: e.target.value.replace(/^#/, "") })}
              aria-label={`Stop ${i + 1} color`}
              className="h-8 w-9 cursor-pointer border-0 bg-transparent p-0"
            />
            <input
              value={stop.hex}
              onChange={(e) => updateStop(i, { hex: e.target.value })}
              maxLength={6}
              className="w-16 rounded border border-transparent bg-transparent font-mono text-sm uppercase tabular-nums text-zinc-800 focus:border-zinc-300 focus:outline-none dark:text-zinc-200"
              aria-label={`Stop ${i + 1} hex`}
            />
            <input
              type="number"
              min={0}
              max={100}
              value={stop.pos}
              onChange={(e) => updateStop(i, { pos: Math.max(0, Math.min(100, Number(e.target.value))) })}
              aria-label={`Stop ${i + 1} position`}
              className="w-14 rounded border border-zinc-200 bg-transparent px-1.5 py-1 font-mono text-xs tabular-nums text-zinc-700 focus:border-zinc-400 focus:outline-none dark:border-zinc-700 dark:text-zinc-300"
            />
            <span className="text-xs text-zinc-400">%</span>
            <button
              type="button"
              onClick={() => removeStop(i)}
              disabled={stops.length <= 2}
              aria-label={`Remove stop ${i + 1}`}
              className="rounded p-1 text-zinc-400 hover:text-red-600 disabled:opacity-30"
            >
              <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </div>
        ))}
        {stops.length < 6 && (
          <button
            type="button"
            onClick={addStop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-zinc-300 px-3 py-2 text-xs font-medium text-zinc-500 hover:border-zinc-500 dark:border-zinc-700"
          >
            <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg>
            Add stop
          </button>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => {
              setStops(p.stops.map((s) => ({ ...s })));
              track("gradient_generated", { type: `preset:${p.name}` });
            }}
            aria-label={`Apply ${p.name} preset`}
            className="h-9 w-16 overflow-hidden rounded-lg border border-zinc-200 transition-transform hover:scale-105 dark:border-zinc-700"
            style={{
              background: `linear-gradient(90deg, ${p.stops.map((s) => `#${fallback(s.hex)} ${s.pos}%`).join(", ")})`,
            }}
            title={p.name}
          />
        ))}
      </div>

      <div
        className="mt-6 h-48 w-full rounded-xl border border-zinc-200 dark:border-zinc-700 overflow-hidden"
        style={{ background: preview, transition: "background 0.3s ease" }}
        role="img"
        aria-label="Gradient preview"
      />

      <div className="mt-4 rounded-xl bg-zinc-50 p-3 dark:bg-zinc-950">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Generated CSS
        </p>
        <code className="block whitespace-pre-wrap break-all font-mono text-xs text-zinc-700 dark:text-zinc-300">
          {css};
        </code>
        <p className="mt-2 mb-2 text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Tailwind arbitrary value
        </p>
        <code className="block whitespace-pre-wrap break-all font-mono text-xs text-zinc-700 dark:text-zinc-300">
          {tailwindClass}
        </code>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-zinc-400 dark:text-zinc-500">
        Tip: click a preset to load a ready-made gradient, or hit random for inspiration. Every stop has its own
        position so you can control exactly where colors blend. Sticking to three stops keeps gradients smooth;
        more than five tends to band.
      </p>
    </div>
  );
}