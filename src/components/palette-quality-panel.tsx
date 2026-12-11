"use client";

import {
  paletteQuality,
  colorDistance,
} from "@/lib/color";

function MetricBar({ label, value, max = 100 }: { label: string; value: number; max?: number }) {
  const pct = Math.round((value / max) * 100);
  const color =
    pct >= 80
      ? "bg-emerald-500"
      : pct >= 60
        ? "bg-amber-500"
        : "bg-red-500";
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-[var(--muted)]">{label}</span>
        <span className="font-mono-codes text-[var(--foreground)]">{value}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--surface-soft)]">
        <div className={`h-full rounded-full transition-all duration-500 ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function DistancePair({ hexA, hexB }: { hexA: string; hexB: string }) {
  const d = colorDistance(hexA, hexB);
  const level = d >= 35 ? "Distinct" : d >= 20 ? "Close" : "Very similar";
  const badgeColor =
    d >= 35
      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300"
      : d >= 20
        ? "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300"
        : "bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300";
  return (
    <div className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] px-3 py-2">
      <div className="flex items-center gap-1">
        <span className="inline-block h-4 w-4 rounded-sm border border-[var(--border-strong)]" style={{ backgroundColor: `#${hexA}` }} />
        <span className="text-[10px] text-[var(--faint)]">+</span>
        <span className="inline-block h-4 w-4 rounded-sm border border-[var(--border-strong)]" style={{ backgroundColor: `#${hexB}` }} />
      </div>
      <span className="font-mono-codes text-xs text-[var(--foreground)]">{d.toFixed(0)} ΔE</span>
      <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold ${badgeColor}`}>{level}</span>
    </div>
  );
}

export function PaletteQualityPanel({ colors }: { colors: string[] }) {
  const quality = paletteQuality(colors);

  const pairs: { a: string; b: string }[] = [];
  for (let i = 0; i < colors.length - 1; i++) {
    pairs.push({ a: colors[i], b: colors[i + 1] });
  }

  return (
    <section className="card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold tracking-tight text-[var(--foreground)]">
          Palette quality
        </h3>
        <div className="flex items-center gap-2">
          <span className="font-mono-codes text-2xl font-bold text-[var(--foreground)]">
            {quality.score}
          </span>
          <span className="text-xs text-[var(--muted)]">/100</span>
        </div>
      </div>

      <div className="mb-5 space-y-3">
        <MetricBar label="Harmony" value={quality.harmony} />
        <MetricBar label="Accessibility" value={quality.accessibility} />
        <MetricBar label="Distinctness" value={quality.distinctness} />
        <MetricBar label="Lightness spread" value={quality.lightnessSpread} />
      </div>

      {pairs.length > 0 && (
        <div>
          <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--faint)]">
            Adjacent distinctness
          </h4>
          <div className="space-y-1.5">
            {pairs.map((p, i) => (
              <DistancePair key={i} hexA={p.a} hexB={p.b} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 rounded-lg bg-[var(--surface-soft)] px-3 py-2.5">
        <p className="text-xs leading-relaxed text-[var(--muted)]">
          {quality.score >= 80
            ? "This palette has excellent visual balance and color variety. Great for production use."
            : quality.score >= 60
              ? "Good palette with solid color relationships. Consider adjusting lightness for better distinction."
              : "This palette could benefit from more distinct colors and better lightness variation."}
        </p>
      </div>
    </section>
  );
}
