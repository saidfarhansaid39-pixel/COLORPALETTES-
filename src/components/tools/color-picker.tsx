"use client";

import { useRef, useState } from "react";
import {
  normalizeHex,
  hexToRgb,
  hexToHsl,
  hexToHsv,
  hexToCmyk,
  hslToHex,
  hsvToRgb,
  rgbToHex,
  shades,
  tints,
  tones,
  harmonize,
  closestNamedColor,
  textContrast,
} from "@/lib/color";
import { track } from "@/lib/analytics";
import { useCopy } from "@/lib/use-copy";

export function ColorPickerTool() {
  const [hex, setHex] = useState("4F46E5");
  const [alpha, setAlpha] = useState(1);
  const boxRef = useRef<HTMLDivElement>(null);
  const { copied, copy } = useCopy();

  const rgb = hexToRgb(hex);
  const hsl = hexToHsl(hex);
  const hsv = hexToHsv(hex);
  const cmyk = hexToCmyk(hex);
  const named = closestNamedColor(hex);

  function updateFromHsv(h: number, s: number, v: number) {
    const r = hsvToRgb(h, s, v);
    setHex(rgbToHex(r.r, r.g, r.b));
  }

  function onBoxPointer(e: React.PointerEvent) {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const h = hsl ? hsl.h : 0;
    updateFromHsv(h, Math.round(x * 100), Math.round((1 - y) * 100));
  }

  function onBoxPointerDown(e: React.PointerEvent) {
    e.currentTarget.setPointerCapture(e.pointerId);
    onBoxPointer(e);
    track("color_selected", { tool: "color-picker" });
  }

  const shadesList = shades(hex, 9);
  const tintsList = tints(hex, 9);
  const tonesList = tones(hex, 9);
  const harmonies = [
    { label: "Complementary", colors: harmonize(hex, "complementary", 3) },
    { label: "Analogous", colors: harmonize(hex, "analogous", 3) },
    { label: "Triadic", colors: harmonize(hex, "triadic", 3) },
  ];

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div
            ref={boxRef}
            onPointerDown={onBoxPointerDown}
            onPointerMove={(e) => {
              if (e.buttons === 1) onBoxPointer(e);
            }}
            role="slider"
            aria-label="Saturation and lightness"
            aria-valuenow={Math.round((hsv?.s ?? 0) * 0.6 + (hsv?.v ?? 0) * 0.4)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuetext={`saturation ${hsv?.s}%, brightness ${hsv?.v}%`}
            tabIndex={0}
            onKeyDown={(e) => {
              const h = hsl?.h ?? 0;
              const s = hsv?.s ?? 0;
              const v = hsv?.v ?? 0;
              if (e.key === "ArrowLeft") updateFromHsv(h, Math.max(0, s - 5), v);
              if (e.key === "ArrowRight") updateFromHsv(h, Math.min(100, s + 5), v);
              if (e.key === "ArrowUp") updateFromHsv(h, s, Math.min(100, v + 5));
              if (e.key === "ArrowDown") updateFromHsv(h, s, Math.max(0, v - 5));
            }}
            className="relative h-56 w-full cursor-crosshair touch-none overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700"
            style={{
              background: `hsl(${hsl?.h ?? 0}, 100%, 50%)`,
            }}
          >
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent)" }} />
            <div
              className="pointer-events-none absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"
              style={{
                left: `${hsv?.s ?? 0}%`,
                top: `${100 - (hsv?.v ?? 0)}%`,
                background: `#${hex}`,
              }}
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Hue</span>
            <input
              type="range"
              min={0}
              max={360}
              value={hsl?.h ?? 0}
              onChange={(e) => updateFromHsv(Number(e.target.value), hsv?.s ?? 0, hsv?.v ?? 100)}
              aria-label="Hue"
              className="h-3 flex-1 cursor-pointer appearance-none rounded-full"
              style={{ background: "linear-gradient(to right, #f00 0%, #ff0 17%, #0f0 33%, #0ff 50%, #00f 67%, #f0f 83%, #f00 100%)" }}
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Alpha</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={alpha}
              onChange={(e) => setAlpha(Number(e.target.value))}
              aria-label="Alpha"
              className="h-3 flex-1 cursor-pointer appearance-none rounded-full"
              style={{ background: "linear-gradient(to right, rgba(79,70,229,0), #4F46E5)" }}
            />
            <span className="w-10 text-right text-sm tabular-nums text-zinc-600 dark:text-zinc-300">
              {Math.round(alpha * 100)}%
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div
              className="h-20 w-20 rounded-xl border border-zinc-200 dark:border-zinc-700"
              style={{
                background: `rgba(${rgb?.r ?? 0}, ${rgb?.g ?? 0}, ${rgb?.b ?? 0}, ${alpha})`,
              }}
            />
            <div>
              <p className="text-xl font-bold tabular-nums text-zinc-900 dark:text-zinc-50">#{hex}</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {named.name} · {named.family}
              </p>
            </div>
          </div>

          <FieldRow label="HEX">
            <input
              value={hex}
              onChange={(e) => setHex(normalizeHex(e.target.value) ?? hex)}
              className="w-full rounded-lg border border-zinc-300 px-3 py-1.5 text-sm tabular-nums text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
              aria-label="HEX"
            />
            <CopyBtn label="HEX" copied={copied} onCopy={() => copy(`#${hex}`, "HEX copied!")} />
          </FieldRow>

          <FieldRow label="RGB">
            <div className="grid grid-cols-3 gap-2">
              {["r", "g", "b"].map((k) => (
                <input
                  key={k}
                  type="number"
                  min={0}
                  max={255}
                  value={rgb?.[k as "r" | "g" | "b"] ?? 0}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    const next = { ...rgb } as { r: number; g: number; b: number };
                    next[k as "r" | "g" | "b"] = v;
                    setHex(rgbToHex(next.r, next.g, next.b));
                  }}
                  aria-label={`RGB ${k}`}
                  className="w-full rounded-lg border border-zinc-300 px-2 py-1.5 text-sm tabular-nums text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                />
              ))}
            </div>
            {rgb && <CopyBtn label="RGB" copied={copied} onCopy={() => copy(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`, "RGB copied!")} />}
          </FieldRow>

          <FieldRow label="HSL">
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: "h", max: 360, unit: "" },
                { key: "s", max: 100, unit: "%" },
                { key: "l", max: 100, unit: "%" },
              ].map((f) => (
                <input
                  key={f.key}
                  type="number"
                  min={0}
                  max={f.max}
                  value={hsl?.[f.key as "h" | "s" | "l"] ?? 0}
                  onChange={(e) => {
                    const cur = hsl ?? { h: 0, s: 0, l: 0 };
                    const next = { ...cur };
                    next[f.key as "h" | "s" | "l"] = Number(e.target.value);
                    setHex(hslToHex(next.h, next.s, next.l));
                  }}
                  aria-label={`HSL ${f.key}`}
                  className="w-full rounded-lg border border-zinc-300 px-2 py-1.5 text-sm tabular-nums text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                />
              ))}
            </div>
            {hsl && <CopyBtn label="HSL" copied={copied} onCopy={() => copy(`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`, "HSL copied!")} />}
          </FieldRow>

          <FieldRow label="HSV">
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: "h", max: 360 },
                { key: "s", max: 100 },
                { key: "v", max: 100 },
              ].map((f) => (
                <input
                  key={f.key}
                  type="number"
                  min={0}
                  max={f.max}
                  value={hsv?.[f.key as "h" | "s" | "v"] ?? 0}
                  onChange={(e) => {
                    const cur = hsv ?? { h: 0, s: 0, v: 0 };
                    const next = { ...cur };
                    next[f.key as "h" | "s" | "v"] = Number(e.target.value);
                    const r = hsvToRgb(next.h, next.s, next.v);
                    setHex(rgbToHex(r.r, r.g, r.b));
                  }}
                  aria-label={`HSV ${f.key}`}
                  className="w-full rounded-lg border border-zinc-300 px-2 py-1.5 text-sm tabular-nums text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                />
              ))}
            </div>
            {hsv && <CopyBtn label="HSV" copied={copied} onCopy={() => copy(`hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`, "HSV copied!")} />}
          </FieldRow>

          <FieldRow label="CMYK">
            <div className="grid grid-cols-4 gap-2">
              {(["c", "m", "y", "k"] as const).map((k) => (
                <input
                  key={k}
                  type="number"
                  min={0}
                  max={100}
                  value={cmyk?.[k] ?? 0}
                  onChange={(e) => {
                    const cur = cmyk ?? { c: 0, m: 0, y: 0, k: 0 };
                    const next = { ...cur };
                    next[k] = Number(e.target.value);
                    const c = Math.max(0, Math.min(100, next.c)) / 100;
                    const m = Math.max(0, Math.min(100, next.m)) / 100;
                    const y = Math.max(0, Math.min(100, next.y)) / 100;
                    const kk = Math.max(0, Math.min(100, next.k)) / 100;
                    setHex(
                      rgbToHex(
                        255 * (1 - c) * (1 - kk),
                        255 * (1 - m) * (1 - kk),
                        255 * (1 - y) * (1 - kk),
                      ),
                    );
                  }}
                  aria-label={`CMYK ${k}`}
                  className="w-full rounded-lg border border-zinc-300 px-2 py-1.5 text-sm tabular-nums text-zinc-900 focus:border-zinc-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
                />
              ))}
            </div>
            {cmyk && <CopyBtn label="CMYK" copied={copied} onCopy={() => copy(`cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`, "CMYK copied!")} />}
          </FieldRow>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        {[
          { label: "Shades (mix with black)", list: shadesList },
          { label: "Tints (mix with white)", list: tintsList },
          { label: "Tones (mix with grey)", list: tonesList },
        ].map((group) => (
          <div key={group.label}>
            <p className="mb-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">{group.label}</p>
            <div className="flex h-10 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
              {group.list.map((c, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setHex(c);
                    track("color_selected", { tool: "color-picker", target: group.label });
                  }}
                  aria-label={`Select #${c}`}
                  className="flex-1 transition-all duration-200 hover:scale-110 hover:brightness-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500"
                  style={{ background: `#${c}` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <p className="mb-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">Matching colors</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {harmonies.map((h) => (
            <div key={h.label}>
              <p className="mb-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">{h.label}</p>
              <div className="flex h-14 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
                {h.colors.map((c, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setHex(c);
                      track("color_selected", { tool: "color-picker", target: h.label });
                    }}
                    aria-label={`Select #${c}`}
                    title={`#${c}`}
                    className="flex-1 transition-all duration-200 hover:scale-110 hover:brightness-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500"
                    style={{ background: `#${c}` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-xl bg-zinc-50 p-4 text-xs text-zinc-500 dark:bg-zinc-950 dark:text-zinc-400">
        <span className="mb-2 block text-xs font-medium text-zinc-700 dark:text-zinc-300">
          CSS for this color
        </span>
        <code className="block whitespace-pre-wrap break-all">
          {`/* ${named.name} */\n.selector { background-color: #${hex}; }`}
        </code>
        <div className="mt-2 flex items-center gap-2">
          <span
            className="inline-block rounded-full border border-zinc-200 px-2.5 py-0.5 dark:border-zinc-700"
            style={{ background: `#${hex}`, color: textContrast(hex) }}
          >
            Preview
          </span>
          <span className="text-zinc-400">Copy the hex, RGB, HSL, HSV or CMYK values above.</span>
        </div>
      </div>
    </div>
  );
}

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-12 shrink-0 text-xs font-medium text-zinc-500 dark:text-zinc-400">{label}</span>
      {children}
    </div>
  );
}

function CopyBtn({ label, copied, onCopy }: { label: string; copied: string | null; onCopy: () => void }) {
  const isCopied = copied?.startsWith(label);
  return (
    <button
      type="button"
      onClick={onCopy}
      className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 active:translate-y-0 active:scale-95 ${
        isCopied
          ? "copy-pop border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
          : "border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-800"
      }`}
    >
      {isCopied ? "Copied!" : "Copy"}
    </button>
  );
}
