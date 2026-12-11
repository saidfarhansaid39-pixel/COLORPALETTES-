import Link from "next/link";
import { getPalettes } from "@/lib/data";
import {
  SORT_OPTIONS,
  PERIOD_OPTIONS,
  parseSort,
  parsePeriod,
  parseLayout,
} from "@/lib/site";
import type { SortKey, PeriodKey } from "@/lib/site";
import { COLOR_BUCKETS, COLOR_BUCKET_COLORS } from "@/lib/color";
import type { ColorBucket } from "@/lib/color";
import { PaletteGrid } from "@/components/palette-grid";
import { PaletteLayout } from "@/components/palette-layout";

export const PAGE_SIZE = 24;

type FilterOverrides = {
  sort?: SortKey;
  period?: PeriodKey;
  layout?: string;
  page?: number;
  colors?: ColorBucket[];
  count?: number;
};

const COLOR_COUNT_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

function parseColors(value: string | string[] | undefined): ColorBucket[] {
  const raw = Array.isArray(value) ? value : value ? [value] : [];
  const valid = raw.filter((v): v is ColorBucket =>
    COLOR_BUCKETS.includes(v as ColorBucket),
  );
  return [...new Set(valid)];
}

export async function PaletteFeed({
  searchParams,
  tag,
  family,
  basePath = "/palettes",
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  tag?: string;
  family?: string;
  basePath?: string;
}) {
  const params = await searchParams;
  const sort = parseSort(params.sort);
  const period = sort === "popular" ? parsePeriod(params.period) : "all";
  const layout = parseLayout(params.layout) ?? "grid";
  const rawPage = typeof params.page === "string" ? params.page : "1";
  const page = Math.max(1, Number(rawPage) || 1);
  const colors = parseColors(params.color);
  const count =
    typeof params.count === "string"
      ? Math.max(0, Math.min(12, Number(params.count) || 0))
      : 0;

  const { palettes, total } = await getPalettes({
    sort,
    tag,
    family,
    colors,
    period,
    colorCount: count || undefined,
    page,
    pageSize: PAGE_SIZE,
  });

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const makeHref = (o: FilterOverrides): string => {
    const sp = new URLSearchParams();
    const s = o.sort ?? sort;
    if (s !== "new") sp.set("sort", s);
    const p = o.period ?? period;
    if (s === "popular" && p !== "all") sp.set("period", p);
    const c = o.colors ?? colors;
    if (c.length > 0) sp.set("color", c.join(","));
    const ct = o.count ?? count;
    if (ct > 0) sp.set("count", String(ct));
    const l = o.layout ?? layout;
    if (l !== "grid") sp.set("layout", l);
    const pg = o.page ?? page;
    if (pg > 1) sp.set("page", String(pg));
    const qs = sp.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  const toggleColor = (bucket: ColorBucket): ColorBucket[] => {
    if (colors.includes(bucket)) return colors.filter((c) => c !== bucket);
    return [...colors, bucket];
  };

  const activeFilterCount = colors.length + (count > 0 ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0;

  return (
    <PaletteLayout
      leftFilter={
        <div className="flex flex-col gap-5">
          {hasActiveFilters && (
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--faint)]">
                Active filters ({activeFilterCount})
              </p>
              <div className="flex flex-wrap gap-2">
                {colors.map((bucket) => {
                  const remaining = colors.filter((c) => c !== bucket);
                  return (
                    <Link
                      key={bucket}
                      href={makeHref({ colors: remaining, page: 1 })}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-transparent px-2.5 py-1 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                    >
                      <span
                        className="h-3 w-3 rounded-sm border border-black/10"
                        style={{ backgroundColor: `#${COLOR_BUCKET_COLORS[bucket]}` }}
                      />
                      {bucket}
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </Link>
                  );
                })}
                {count > 0 && (
                  <Link
                    href={makeHref({ count: 0, page: 1 })}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-transparent px-2.5 py-1 text-xs font-medium text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                  >
                    <span className="h-3 w-3 rounded-full bg-[var(--faint)]" />
                    {count} swatches
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </Link>
                )}
              </div>
            </div>
          )}

          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--faint)]">
              Sort by
            </p>
            <div className="flex flex-col gap-1">
              {SORT_OPTIONS.map((o) => {
                const isActive = sort === o.key;
                return (
                  <Link
                    key={o.key}
                    href={makeHref({ sort: o.key, page: 1 })}
                    className={
                      isActive
                        ? "rounded-lg bg-[var(--primary)] px-3.5 py-2 text-sm font-medium text-white"
                        : "rounded-lg border border-[var(--border)] px-3.5 py-2 text-sm text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]"
                    }
                  >
                    {o.label}
                  </Link>
                );
              })}
            </div>
          </div>

          {sort === "popular" && (
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--faint)]">
                Time period
              </p>
              <div className="flex flex-col gap-1">
                {PERIOD_OPTIONS.map((o) => (
                  <Link
                    key={o.key}
                    href={makeHref({ period: o.key, page: 1 })}
                    className={
                      period === o.key
                        ? "rounded-lg bg-[var(--primary)] px-3.5 py-2 text-sm font-medium text-white"
                        : "rounded-lg border border-[var(--border)] px-3.5 py-2 text-sm text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]"
                    }
                  >
                    {o.label}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--faint)]">
              Colors
            </p>
            <div className="flex flex-col gap-1">
              {COLOR_BUCKETS.map((bucket) => {
                const active = colors.includes(bucket);
                const swatchColor = COLOR_BUCKET_COLORS[bucket];
                return (
                  <Link
                    key={bucket}
                    href={makeHref({ colors: toggleColor(bucket), page: 1 })}
                    aria-pressed={active}
                    className={
                      active
                        ? "flex items-center justify-between rounded-lg border-2 border-[var(--primary)] bg-[var(--primary)] px-3.5 py-2 text-sm font-medium text-white"
                        : "flex items-center justify-between rounded-lg border border-[var(--border)] px-3.5 py-2 text-sm text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-soft)] hover:text-[var(--foreground)]"
                    }
                  >
                    <span>{bucket}</span>
                    <span
                      className={`h-3.5 w-5 rounded-sm border border-black/10 ${
                        active ? "ring-1 ring-white dark:ring-[var(--background)]" : ""
                      }`}
                      style={{ backgroundColor: `#${swatchColor}` }}
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--faint)]">
              Swatch count
            </p>
            <div className="flex flex-wrap gap-2">
              {COLOR_COUNT_OPTIONS.map((c) => {
                const isActive = count === c;
                return (
                  <Link
                    key={c}
                    href={makeHref({ count: count === c ? 0 : c, page: 1 })}
                    aria-pressed={isActive}
                    className={
                      isActive
                        ? "rounded-full bg-[var(--primary)] px-3.5 py-1.5 text-sm font-medium text-white"
                        : "rounded-full border border-[var(--border)] bg-transparent px-3.5 py-1.5 text-sm text-[var(--muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                    }
                  >
                    {c}
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--faint)]">
              Layout
            </p>
            <div className="flex overflow-hidden rounded-lg border border-[var(--border)]">
              <Link
                href={makeHref({ layout: "grid", page: 1 })}
                className={
                  layout === "grid"
                    ? "bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white"
                    : "bg-transparent px-4 py-2 text-sm text-[var(--muted)]"
                }
              >
                Grid
              </Link>
              <Link
                href={makeHref({ layout: "list", page: 1 })}
                className={
                  layout === "list"
                    ? "bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white"
                    : "bg-transparent px-4 py-2 text-sm text-[var(--muted)]"
                }
              >
                List
              </Link>
            </div>
          </div>
        </div>
      }
    >
      <div>
        <PaletteGrid palettes={palettes} layout={layout} />

        {totalPages > 1 && (
          <nav
            className="mt-8 flex items-center justify-center gap-4"
            aria-label="Pagination"
          >
            <span className="text-sm text-[var(--muted)]">
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-2">
              {page > 1 && (
                <Link
                  href={makeHref({ page: page - 1 })}
                  className="btn btn-secondary btn-sm"
                >
                  Previous
                </Link>
              )}
              {page < totalPages && (
                <Link
                  href={makeHref({ page: page + 1 })}
                  className="btn btn-secondary btn-sm"
                >
                  Next
                </Link>
              )}
            </div>
          </nav>
        )}
      </div>
    </PaletteLayout>
  );
}
