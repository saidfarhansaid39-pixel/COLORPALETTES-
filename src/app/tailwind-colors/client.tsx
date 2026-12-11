"use client";

import { useCallback, useMemo, useState } from "react";
import { useCopy } from "@/lib/use-copy";
import { textContrast } from "@/lib/color";

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;

const TAILWIND_COLORS: Record<string, Record<number, string>> = {
  slate:    { 50:"#f8fafc", 100:"#f1f5f9", 200:"#e2e8f0", 300:"#cbd5e1", 400:"#94a3b8", 500:"#64748b", 600:"#475569", 700:"#334155", 800:"#1e293b", 900:"#0f172a", 950:"#020617" },
  gray:     { 50:"#f9fafb", 100:"#f3f4f6", 200:"#e5e7eb", 300:"#d1d5db", 400:"#9ca3af", 500:"#6b7280", 600:"#4b5563", 700:"#374151", 800:"#1f2937", 900:"#111827", 950:"#030712" },
  zinc:     { 50:"#fafafa", 100:"#f4f4f5", 200:"#e4e4e7", 300:"#d4d4d8", 400:"#a1a1aa", 500:"#71717a", 600:"#52525b", 700:"#3f3f46", 800:"#27272a", 900:"#18181b", 950:"#09090b" },
  neutral:  { 50:"#fafafa", 100:"#f5f5f5", 200:"#e5e5e5", 300:"#d4d4d4", 400:"#a3a3a3", 500:"#737373", 600:"#525252", 700:"#404040", 800:"#262626", 900:"#171717", 950:"#0a0a0a" },
  stone:    { 50:"#fafaf9", 100:"#f5f5f4", 200:"#e7e5e4", 300:"#d6d3d1", 400:"#a8a29e", 500:"#78716c", 600:"#57534e", 700:"#44403c", 800:"#292524", 900:"#1c1917", 950:"#0c0a09" },
  red:      { 50:"#fef2f2", 100:"#fee2e2", 200:"#fecaca", 300:"#fca5a5", 400:"#f87171", 500:"#ef4444", 600:"#dc2626", 700:"#b91c1c", 800:"#991b1b", 900:"#7f1d1d", 950:"#450a0a" },
  orange:   { 50:"#fff7ed", 100:"#ffedd5", 200:"#fed7aa", 300:"#fdba74", 400:"#fb923c", 500:"#f97316", 600:"#ea580c", 700:"#c2410c", 800:"#9a3412", 900:"#7c2d12", 950:"#431407" },
  amber:    { 50:"#fffbeb", 100:"#fef3c7", 200:"#fde68a", 300:"#fcd34d", 400:"#fbbf24", 500:"#f59e0b", 600:"#d97706", 700:"#b45309", 800:"#92400e", 900:"#78350f", 950:"#451a03" },
  yellow:   { 50:"#fefce8", 100:"#fef9c3", 200:"#fef08a", 300:"#fde047", 400:"#facc15", 500:"#eab308", 600:"#ca8a04", 700:"#a16207", 800:"#854d0e", 900:"#713f12", 950:"#422006" },
  lime:     { 50:"#f7fee7", 100:"#ecfccb", 200:"#d9f99d", 300:"#bef264", 400:"#a3e635", 500:"#84cc16", 600:"#65a30d", 700:"#4d7c0f", 800:"#3f6212", 900:"#365314", 950:"#1a2e05" },
  green:    { 50:"#f0fdf4", 100:"#dcfce7", 200:"#bbf7d0", 300:"#86efac", 400:"#4ade80", 500:"#22c55e", 600:"#16a34a", 700:"#15803d", 800:"#166534", 900:"#14532d", 950:"#052e16" },
  emerald:  { 50:"#ecfdf5", 100:"#d1fae5", 200:"#a7f3d0", 300:"#6ee7b7", 400:"#34d399", 500:"#10b981", 600:"#059669", 700:"#047857", 800:"#065f46", 900:"#064e3b", 950:"#022c22" },
  teal:     { 50:"#f0fdfa", 100:"#ccfbf1", 200:"#99f6e4", 300:"#5eead4", 400:"#2dd4bf", 500:"#14b8a6", 600:"#0d9488", 700:"#0f766e", 800:"#115e59", 900:"#134e4a", 950:"#042f2e" },
  cyan:     { 50:"#ecfeff", 100:"#cffafe", 200:"#a5f3fc", 300:"#67e8f9", 400:"#22d3ee", 500:"#06b6d4", 600:"#0891b2", 700:"#0e7490", 800:"#155e75", 900:"#164e63", 950:"#083344" },
  sky:      { 50:"#f0f9ff", 100:"#e0f2fe", 200:"#bae6fd", 300:"#7dd3fc", 400:"#38bdf8", 500:"#0ea5e9", 600:"#0284c7", 700:"#0369a1", 800:"#075985", 900:"#0c4a6e", 950:"#082f49" },
  blue:     { 50:"#eff6ff", 100:"#dbeafe", 200:"#bfdbfe", 300:"#93c5fd", 400:"#60a5fa", 500:"#3b82f6", 600:"#2563eb", 700:"#1d4ed8", 800:"#1e40af", 900:"#1e3a8a", 950:"#172554" },
  indigo:   { 50:"#eef2ff", 100:"#e0e7ff", 200:"#c7d2fe", 300:"#a5b4fc", 400:"#818cf8", 500:"#6366f1", 600:"#4f46e5", 700:"#4338ca", 800:"#3730a3", 900:"#312e81", 950:"#1e1b4b" },
  violet:   { 50:"#f5f3ff", 100:"#ede9fe", 200:"#ddd6fe", 300:"#c4b5fd", 400:"#a78bfa", 500:"#8b5cf6", 600:"#7c3aed", 700:"#6d28d9", 800:"#5b21b6", 900:"#4c1d95", 950:"#2e1065" },
  purple:   { 50:"#faf5ff", 100:"#f3e8ff", 200:"#e9d5ff", 300:"#d8b4fe", 400:"#c084fc", 500:"#a855f7", 600:"#9333ea", 700:"#7e22ce", 800:"#6b21a8", 900:"#581c87", 950:"#3b0764" },
  fuchsia:  { 50:"#fdf4ff", 100:"#fae8ff", 200:"#f5d0fe", 300:"#f0abfc", 400:"#e879f9", 500:"#d946ef", 600:"#c026d3", 700:"#a21caf", 800:"#86198f", 900:"#701a75", 950:"#4a044e" },
  pink:     { 50:"#fdf2f8", 100:"#fce7f3", 200:"#fbcfe8", 300:"#f9a8d4", 400:"#f472b6", 500:"#ec4899", 600:"#db2777", 700:"#be185d", 800:"#9d174d", 900:"#831843", 950:"#500724" },
  rose:     { 50:"#fff1f2", 100:"#ffe4e6", 200:"#fecdd3", 300:"#fda4af", 400:"#fb7185", 500:"#f43f5e", 600:"#e11d48", 700:"#be123c", 800:"#9f1239", 900:"#881337", 950:"#4c0519" },
};

const COLOR_NAMES = Object.keys(TAILWIND_COLORS);

function SwatchPopup({
  hex,
  colorName,
  shade,
  onClose,
  copied,
  onCopy,
}: {
  hex: string;
  colorName: string;
  shade: number;
  onClose: () => void;
  copied: boolean;
  onCopy: (text: string) => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30" onClick={onClose}>
      <div
        className="rounded-xl border border-zinc-200 bg-white p-6 shadow-xl dark:border-zinc-700 dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="mb-4 h-28 w-48 rounded-lg"
          style={{ backgroundColor: hex }}
        />
        <p className="font-mono-codes text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {colorName}-{shade}
        </p>
        <p className="mt-1 font-mono-codes text-xs text-zinc-500 dark:text-zinc-400">
          {hex.toUpperCase()}
        </p>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            onClick={() => onCopy(hex.toUpperCase())}
            className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {copied ? "Copied!" : "Copy hex"}
          </button>
          <button
            type="button"
            onClick={() => onCopy(`bg-${colorName}-${shade}`)}
            className="rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {copied ? "Copied!" : "Copy class"}
          </button>
        </div>
      </div>
    </div>
  );
}

function MockUI({ colors }: { colors: Record<string, string> }) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white overflow-hidden dark:border-zinc-800 dark:bg-zinc-900">
      <div className="p-4" style={{ backgroundColor: colors.primary || "#3b82f6" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded" style={{ backgroundColor: colors.secondary || "#1d4ed8" }} />
            <span className="text-sm font-semibold" style={{ color: colors.primaryText || "#ffffff" }}>
              AppName
            </span>
          </div>
          <div className="flex gap-3">
            <span className="text-xs" style={{ color: colors.primaryText || "#ffffff" }}>Home</span>
            <span className="text-xs" style={{ color: colors.primaryText || "#ffffff" }}>About</span>
            <span className="text-xs" style={{ color: colors.primaryText || "#ffffff" }}>Contact</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="mb-4 rounded-lg p-3" style={{ backgroundColor: colors.surface || "#f8fafc" }}>
          <p className="text-xs font-medium" style={{ color: colors.muted || "#64748b" }}>Welcome back</p>
          <p className="mt-1 text-lg font-bold" style={{ color: colors.text || "#0f172a" }}>Dashboard</p>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Users", value: "1,234" },
            { label: "Revenue", value: "$5.6k" },
            { label: "Growth", value: "+12%" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-lg p-2 text-center" style={{ backgroundColor: colors.surface || "#f8fafc" }}>
              <p className="text-[10px]" style={{ color: colors.muted || "#64748b" }}>{stat.label}</p>
              <p className="text-xs font-bold" style={{ color: colors.text || "#0f172a" }}>{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 flex gap-2">
          <button
            type="button"
            className="rounded-lg px-4 py-1.5 text-xs font-semibold"
            style={{ backgroundColor: colors.primary || "#3b82f6", color: colors.primaryText || "#ffffff" }}
          >
            Get Started
          </button>
          <button
            type="button"
            className="rounded-lg border px-4 py-1.5 text-xs font-semibold"
            style={{ borderColor: colors.border || "#e2e8f0", color: colors.text || "#0f172a" }}
          >
            Learn more
          </button>
        </div>
      </div>
    </div>
  );
}

export function TailwindColorsClient() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<{ color: string; shade: number; hex: string } | null>(null);
  const [previewColors, setPreviewColors] = useState<Record<string, string>>({});
  const { copied, copy } = useCopy();

  const filtered = useMemo(() => {
    if (!query.trim()) return COLOR_NAMES;
    const q = query.toLowerCase().trim();
    return COLOR_NAMES.filter((name) => name.includes(q));
  }, [query]);

  const handleSwatchClick = useCallback((color: string, shade: number, hex: string) => {
    setSelected({ color, shade, hex });
  }, []);

  return (
    <>
      <div className="mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter colors... (e.g. blue, rose, stone)"
          className="w-full max-w-sm rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder:text-zinc-500"
        />
      </div>

      <div className="space-y-8">
        {filtered.map((colorName) => (
          <section key={colorName}>
            <h2 className="mb-3 text-sm font-semibold capitalize text-zinc-900 dark:text-zinc-100">
              {colorName}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {SHADES.map((shade) => {
                const hex = TAILWIND_COLORS[colorName][shade];
                const fg = textContrast(hex);
                return (
                  <button
                    key={shade}
                    type="button"
                    onClick={() => handleSwatchClick(colorName, shade, hex)}
                    className="group flex h-16 w-16 flex-col items-center justify-center rounded-lg transition-transform hover:scale-110 hover:shadow-md sm:h-20 sm:w-20"
                    style={{ backgroundColor: hex }}
                    title={`${colorName}-${shade} — ${hex.toUpperCase()}`}
                  >
                    <span
                      className="text-[9px] font-bold leading-none sm:text-[10px]"
                      style={{ color: fg }}
                    >
                      {shade}
                    </span>
                    <span
                      className="mt-0.5 hidden text-[8px] font-mono leading-none opacity-0 transition-opacity group-hover:opacity-100 sm:block"
                      style={{ color: fg }}
                    >
                      {hex.toUpperCase()}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-sm text-zinc-500 dark:text-zinc-400">
          No color families match &quot;{query}&quot;
        </p>
      )}

      <section className="mt-16 max-w-3xl" aria-labelledby="preview-heading">
        <h2 id="preview-heading" className="mb-2 font-display text-xl font-medium text-zinc-900 dark:text-zinc-100">
          Preview on UI
        </h2>
        <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
          Click any swatch above to assign it a UI role. Selected roles show
          live in the mock interface below.
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {Object.entries(previewColors).map(([role, hex]) => (
            <button
              key={role}
              type="button"
              onClick={() => {
                setPreviewColors((prev) => {
                  const next = { ...prev };
                  delete next[role];
                  return next;
                });
              }}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
            >
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: hex }} />
              {role}
              <span className="text-zinc-400 dark:text-zinc-500">&times;</span>
            </button>
          ))}
        </div>
        <MockUI colors={previewColors} />
      </section>

      <section className="mt-12 max-w-3xl" aria-labelledby="usage-heading">
        <h2 id="usage-heading" className="mb-4 font-display text-xl font-medium text-zinc-900 dark:text-zinc-100">
          How Tailwind colors work
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Shade scale</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              Each color has 11 shades from 50 (lightest) to 950 (darkest). Use
              50–200 for backgrounds, 400–600 for text and icons, 700–900 for
              deep accents and dark mode.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Usage in Tailwind</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              Use classes like <code className="font-mono-codes text-xs bg-zinc-100 dark:bg-zinc-800 px-1 rounded">bg-blue-500</code>,{" "}
              <code className="font-mono-codes text-xs bg-zinc-100 dark:bg-zinc-800 px-1 rounded">text-rose-600</code>, or{" "}
              <code className="font-mono-codes text-xs bg-zinc-100 dark:bg-zinc-800 px-1 rounded">border-green-300</code> for
              rapid prototyping.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Neutral families</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              Slate, gray, zinc, neutral, and stone are neutral families with
              different warm/cool undertones. Pick one and stay consistent.
            </p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Dark mode</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              Tailwind supports dark mode via the <code className="font-mono-codes text-xs bg-zinc-100 dark:bg-zinc-800 px-1 rounded">dark:</code> variant.
              Map light shades to dark equivalents, e.g.{" "}
              <code className="font-mono-codes text-xs bg-zinc-100 dark:bg-zinc-800 px-1 rounded">bg-blue-50 dark:bg-blue-950</code>.
            </p>
          </div>
        </div>
      </section>

      {selected && (
        <SwatchPopup
          hex={selected.hex}
          colorName={selected.color}
          shade={selected.shade}
          onClose={() => setSelected(null)}
          copied={copied !== null}
          onCopy={(text) => copy(text)}
        />
      )}
    </>
  );
}
