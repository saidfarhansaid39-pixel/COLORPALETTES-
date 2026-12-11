"use client";

import { useState } from "react";
import Link from "next/link";
import { generateSimilar } from "@/lib/palette-engine";
import { track } from "@/lib/analytics";
import { useCopy } from "@/lib/use-copy";

function stableSeed(colors: string[]): number {
  let hash = 2166136261;
  for (const ch of colors.join(",")) {
    hash ^= ch.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function SimilarVariations({ colors }: { colors: string[] }) {
  const [variations, setVariations] = useState<string[][]>(() =>
    generateSimilar(colors, 6, stableSeed(colors)),
  );
  const { copied, copy } = useCopy();
  const [active, setActive] = useState<number | null>(null);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Variations worth trying
        </h2>
        <button
          type="button"
          onClick={() => {
            setVariations(generateSimilar(colors, 6));
            setActive(null);
            track("palette_generated", { variation: "similar_detail" });
          }}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-4 py-2 text-sm font-medium text-[var(--foreground)] transition-all hover:bg-[var(--surface-soft)] active:scale-95"
        >
          <svg aria-hidden width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12a8 8 0 0 1 14.9-3M20 12a8 8 0 0 1-14.9 3M18 4v5h-5M6 20v-5h5" />
          </svg>
          More variations
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {variations.map((v, vi) => (
          <button
            key={vi}
            type="button"
            onClick={() => {
              setActive(vi);
              copy(v.map((c) => `#${c}`).join(", "), "Variation copied!");
              track("color_copied", { format: "variation" });
            }}
            className="group card card-hover overflow-hidden text-left active:scale-[0.98]"
            aria-label={`Variation ${vi + 1} — copy hex codes`}
          >
            <div className="flex h-16 w-full">
              {v.map((c, ci) => (
                <div
                  key={ci}
                  className="h-full flex-1 transition-all group-hover:flex-[1.4]"
                  style={{ backgroundColor: `#${c}` }}
                />
              ))}
            </div>
            <p className="flex items-center justify-between px-3 py-2 text-xs font-medium text-[var(--muted)]">
              <span>
                {copied === v.map((c) => `#${c}`).join(", ") && active === vi
                  ? "Copied!"
                  : `Variation ${vi + 1}`}
              </span>
              <svg aria-hidden width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-0 transition-opacity group-hover:opacity-100">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
              </svg>
            </p>
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <span className="text-xs text-[var(--muted)]">
          Love a variation? Use it in the generator →
        </span>
        <Link
          href={`/color-palette-generator?colors=${encodeURIComponent(variations[active ?? 0]?.join(",") ?? "")}`}
          className="text-xs font-semibold text-[var(--primary)] underline-offset-4 hover:underline"
        >
          Open in generator
        </Link>
      </div>
    </div>
  );
}
