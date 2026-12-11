import Link from "next/link";
import { normalizeHex, textContrast, hexToRgb } from "@/lib/color";

export function SwatchRow({ colors }: { colors: string[] }) {
  return (
    <div className="flex h-14 w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
      {colors.map((c, i) => {
        const hex = normalizeHex(c) ?? c;
        return (
          <div
            key={`${hex}-${i}`}
            className="relative flex-1"
            style={{ backgroundColor: `#${hex}` }}
          >
            <span
              className="absolute bottom-1 left-1 text-[9px] font-medium tracking-wide"
              style={{ color: textContrast(hex) }}
            >
              #{hex}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function SwatchList({
  items,
  hrefFor,
}: {
  items: { name: string; hex: string; url: string }[];
  hrefFor?: (url: string) => string;
}) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((c) => {
        const hex = normalizeHex(c.hex) ?? c.hex;
        const rgb = hexToRgb(hex);
        const href = hrefFor ? hrefFor(c.url) : c.url;
        return (
          <Link
            key={c.name}
            href={href}
            className="overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600"
          >
            <div
              className="flex h-16 items-end justify-between p-2"
              style={{ backgroundColor: `#${hex}` }}
            >
              <span
                className="text-xs font-bold"
                style={{ color: textContrast(hex) }}
              >
                #{hex}
              </span>
            </div>
            <div className="px-3 py-2">
              <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                {c.name}
              </p>
              {rgb && (
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  rgb({rgb.r}, {rgb.g}, {rgb.b})
                </p>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
