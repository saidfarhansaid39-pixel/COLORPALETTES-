import Link from "next/link";
import type { PaletteDTO } from "@/lib/data";
import { colorDistance, paletteQuality, relativeLuminance } from "@/lib/color";
import { LikeButton } from "@/components/like-button";
import { CopyButton } from "@/components/copy-button";
import { DownloadMenu } from "@/components/download-menu";
import { SaveToCollection } from "@/components/save-to-collection";

function QualityBadge({ score, label }: { score: number; label: string }) {
  const color =
    score >= 80
      ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800"
      : score >= 60
        ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800"
        : "bg-white/80 text-zinc-600 border-zinc-200 dark:bg-zinc-900/80 dark:text-zinc-400 dark:border-zinc-700";
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm ${color}`}>
      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ backgroundColor: score >= 80 ? "#059669" : score >= 60 ? "#D97706" : "#9CA3AF" }} />
      {label}
    </span>
  );
}

function DistinctPips({ colors }: { colors: string[] }) {
  return (
    <div className="flex items-center gap-1" title="Adjacent color distinctness">
      {colors.slice(0, -1).map((hex, i) => {
        const d = colorDistance(hex, colors[i + 1]);
        return (
          <span
            key={i}
            className="inline-block h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: d >= 35 ? "#059669" : d >= 20 ? "#D97706" : "#DC2626",
            }}
            title={`${d.toFixed(0)} ΔE`}
          />
        );
      })}
    </div>
  );
}

export function PaletteCard({ palette }: { palette: PaletteDTO }) {
  const href = `/palette/${palette.id}-${palette.slug}`;
  const hexText = palette.colors.map((c) => `#${c}`).join(", ");
  const swatchCount = palette.colors.length;
  const quality = paletteQuality(palette.colors);

  return (
    <article className="card card-hover group relative flex h-full flex-col overflow-hidden">
      <Link href={href} className="block" aria-label={`${palette.name} color palette`}>
        <div
          className="relative flex h-44 w-full flex-col overflow-hidden sm:h-52"
          style={{ viewTransitionName: `swatch-${palette.id}` }}
        >
          {palette.colors.map((hex, i) => (
            <div
              key={i}
              className="group/band relative flex-1 transition-all duration-300"
              style={{ backgroundColor: `#${hex}`, willChange: "background-color" }}
            >
              <span
                className="absolute inset-0 flex items-center justify-center font-mono-codes text-xs font-semibold opacity-0 transition-opacity duration-200 group-hover/band:opacity-100"
                style={{ color: relativeLuminance(hex) > 0.5 ? "#0a0a0a" : "#ffffff" }}
              >
                #{hex}
              </span>
            </div>
          ))}
          <span className="pointer-events-none absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-black/20 font-mono-codes text-[10px] font-semibold text-white/90 backdrop-blur-sm">
            {swatchCount}
          </span>
          {quality.score > 0 && (
            <span className="pointer-events-none absolute left-2.5 top-2.5">
              <QualityBadge score={quality.score} label={quality.label} />
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={href}
              className="block truncate text-[15px] font-semibold leading-snug tracking-tight text-[var(--foreground)] transition-colors hover:text-[var(--muted)]"
            >
              {palette.name}
            </Link>
            {palette.tags && palette.tags.length > 0 && (
              <p className="mt-1 truncate text-[11px] uppercase tracking-[0.08em] text-[var(--faint)]">
                {palette.tags.map((t) => t.name).join(" · ")}
              </p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-1 opacity-70 transition-opacity group-hover:opacity-100">
            <LikeButton paletteId={palette.id} initialCount={palette.likesCount} initialLiked={false} />
            <SaveToCollection paletteId={palette.id} />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {palette.colors.map((c, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-soft)] px-1.5 py-0.5 font-mono-codes text-[10px] text-[var(--muted)]"
            >
              <span className="inline-block h-2 w-2 rounded-sm" style={{ backgroundColor: `#${c}` }} />
              #{c}
            </span>
          ))}
        </div>

        <div className="mt-2 flex items-center gap-1.5">
          <DistinctPips colors={palette.colors} />
          <span className="text-[9px] text-[var(--faint)]">distinctness</span>
        </div>

        <div className="mt-auto flex gap-2 pt-3">
          <CopyButton text={hexText} label="Copy HEX" variant="primary" />
          <DownloadMenu name={palette.name} colors={palette.colors} />
        </div>
      </div>
    </article>
  );
}
