export const SITE_NAME = "Color Palettes";
export const SITE_TITLE = `Color Palettes — The Ultimate Color Palettes Generator`;
export const SITE_DESCRIPTION =
  "The ultimate color palettes generator and library for designers and developers. Discover, create, and export beautiful color palettes for UI design, branding, and web projects. Find perfect color schemes, hex codes, and CSS values instantly.";
export const SITE_URL =
  process.env.APP_URL?.replace(/\/$/, "") ?? "https://colorpalettes.site";
export const EXTENSION_STORE_URL = "https://chromewebstore.google.com";
export const TAGS = "color palettes, hex codes, color schemes, color combinations";

export const SORT_OPTIONS = [
  { key: "new", label: "New" },
  { key: "popular", label: "Popular" },
  { key: "trending", label: "Trending (7d)" },
  { key: "random", label: "Random" },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]["key"];

export const parseSort = (value: string | string[] | undefined): SortKey => {
  if (typeof value !== "string") return "new";
  return SORT_OPTIONS.some((o) => o.key === value)
    ? (value as SortKey)
    : "new";
};

export const PERIOD_OPTIONS = [
  { key: "week", label: "Week" },
  { key: "month", label: "Month" },
  { key: "year", label: "Year" },
  { key: "all", label: "All time" },
] as const;

export type PeriodKey = (typeof PERIOD_OPTIONS)[number]["key"];

export const parsePeriod = (value: string | string[] | undefined): PeriodKey => {
  if (typeof value !== "string") return "all";
  return PERIOD_OPTIONS.some((o) => o.key === value)
    ? (value as PeriodKey)
    : "all";
};

export const LAYOUT_OPTIONS = [
  { key: "grid", label: "Grid" },
  { key: "list", label: "List" },
] as const;

export type LayoutKey = (typeof LAYOUT_OPTIONS)[number]["key"];

export function parseLayout(value?: string | string[] | undefined): LayoutKey | undefined {
  const v = typeof value === "string" ? value : value?.[0];
  return LAYOUT_OPTIONS.map((opt) => opt.key).includes(v as LayoutKey) ? (v as LayoutKey) : undefined;
}
