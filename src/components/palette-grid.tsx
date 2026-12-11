import Link from "next/link";
import type { PaletteDTO } from "@/lib/data";
import { PaletteCard } from "@/components/palette-card";
import { CopyButton } from "@/components/copy-button";
import { DownloadMenu } from "@/components/download-menu";

type PaletteGridProps = {
  palettes: PaletteDTO[];
  layout?: "grid" | "list";
};

export function PaletteGrid({ palettes, layout = "grid" }: PaletteGridProps) {
  if (palettes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <div className="relative h-16 w-16 opacity-30">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className="absolute inset-0 h-full w-full text-[var(--faint)]"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        </div>
        <div>
          <p className="text-lg font-medium text-[var(--foreground)]">
            No palettes found
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Try adjusting your filters or search for something else.
          </p>
          <Link
            href="/palettes"
            className="btn btn-secondary btn-sm mt-4"
          >
            Clear all filters
          </Link>
        </div>
      </div>
    );
  }

  if (layout === "list") {
    return (
      <div className="space-y-3">
        {palettes.map((palette) => (
          <div
            key={palette.id}
            className="card card-hover group flex items-center gap-4 overflow-hidden p-3"
          >
            <div
              className="relative flex h-14 w-24 shrink-0 overflow-hidden rounded-lg"
              style={{ viewTransitionName: `swatch-${palette.id}` }}
            >
              {palette.colors.map((hex, i) => (
                <div
                  key={i}
                  className="h-full w-1/2"
                  style={{ backgroundColor: `#${hex}` }}
                  aria-label={`#${hex}`}
                />
              ))}
            </div>
            <div className="min-w-0 flex-1">
              <Link
                href={`/palette/${palette.id}-${palette.slug}`}
                className="block truncate text-sm font-semibold text-[var(--foreground)] hover:text-[var(--muted)]"
              >
                {palette.name}
              </Link>
              <p className="mt-0.5 text-xs text-[var(--faint)]">
                {palette.colors.length} colors · {palette.tags?.length ?? 0} tags
              </p>
            </div>
            <div className="flex shrink-0 gap-1 opacity-60 transition-opacity group-hover:opacity-100">
              <CopyButton text={palette.colors.map((c) => `#${c}`).join(", ")} label="Copy" variant="default" />
              <DownloadMenu name={palette.name} colors={palette.colors} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  const groups = new Map<number, PaletteDTO[]>();
  for (const palette of palettes) {
    const count = palette.colors.length;
    const group = groups.get(count) ?? [];
    group.push(palette);
    groups.set(count, group);
  }
  const ordered = [...groups.entries()].sort((a, b) => a[0] - b[0]);

  return (
    <div role="region" aria-label="Color palettes" className="space-y-8">
      {ordered.map(([count, items]) => (
        <section key={count} aria-label={`${count} color palettes`}>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--faint)]">
            {count === 1 ? "Single color" : `${count} colors`}
          </h3>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((palette) => (
              <PaletteCard key={palette.id} palette={palette} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
