"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";

type Palette = {
  id: number;
  name: string;
  slug: string;
  colors: string[];
  tags: { name: string }[];
};

const QUICK_FILTERS = ["Warm", "Cool", "Pastel", "Dark", "Vibrant", "Neon", "Earth", "Vintage", "Minimal"] as const;

const SUGGESTIONS = [
  "sunset beach brand",
  "dark moody tech",
  "pastel nursery",
  "vintage bakery",
  "neon cyberpunk",
];

function fuzzyMatch(text: string, query: string): boolean {
  const lower = text.toLowerCase();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return words.every((w) => lower.includes(w));
}

export function AiSearch({ palettes }: { palettes: Palette[] }) {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  const results = useMemo(() => {
    const effective = activeFilter ? (debouncedQuery ? debouncedQuery : activeFilter) : debouncedQuery;
    if (!effective) return [];
    return palettes.filter((p) => {
      const tagNames = p.tags.map((t) => t.name).join(" ");
      const searchable = `${p.name} ${tagNames}`;
      return fuzzyMatch(searchable, effective);
    });
  }, [debouncedQuery, activeFilter, palettes]);

  const handleFilterClick = (filter: string) => {
    if (activeFilter === filter) {
      setActiveFilter(null);
    } else {
      setActiveFilter(filter);
      setQuery("");
    }
  };

  const effectiveQuery = activeFilter && !debouncedQuery ? activeFilter : debouncedQuery;
  const showResults = effectiveQuery.length > 0;

  return (
    <div className="w-full max-w-2xl">
      <div className="relative">
        <svg
          aria-hidden
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--faint)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (activeFilter) setActiveFilter(null);
          }}
          placeholder="Search palettes... try 'sunset beach brand' or 'dark moody tech'"
          className="field h-12 pl-10 pr-4 text-sm"
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {QUICK_FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => handleFilterClick(filter)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              activeFilter === filter
                ? "border-[var(--primary)] bg-[var(--primary)] text-white"
                : "border-[var(--border)] bg-transparent text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {showResults && (
        <div className="mt-4">
          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {results.slice(0, 8).map((palette) => (
                <Link
                  key={palette.id}
                  href={`/palette/${palette.slug}`}
                  className="card card-hover group flex items-center gap-3 p-3"
                >
                  <div className="flex h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[var(--border)]">
                    {palette.colors.slice(0, 4).map((color, i) => (
                      <div key={i} className="h-full w-1/4" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[var(--foreground)] group-hover:text-[var(--primary)]">
                      {palette.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--faint)]">
                      {palette.colors.length} colors
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-soft)] p-8 text-center">
              <p className="text-sm font-medium text-[var(--muted)]">No palettes found</p>
              <p className="mt-1 text-xs text-[var(--faint)]">
                Try different keywords like &ldquo;sunset&rdquo;, &ldquo;tech&rdquo;, or &ldquo;pastel&rdquo;
              </p>
            </div>
          )}
        </div>
      )}

      {!showResults && (
        <div className="mt-6 text-center">
          <p className="text-xs text-[var(--faint)]">
            Try:{" "}
            {SUGGESTIONS.map((s, i) => (
              <span key={s}>
                <button
                  type="button"
                  onClick={() => setQuery(s)}
                  className="font-medium text-[var(--muted)] underline decoration-[var(--border-strong)] underline-offset-2 transition-colors hover:text-[var(--foreground)]"
                >
                  {s}
                </button>
                {i < SUGGESTIONS.length - 1 && <span className="mx-1 text-[var(--border-strong)]">·</span>}
              </span>
            ))}
          </p>
        </div>
      )}
    </div>
  );
}
