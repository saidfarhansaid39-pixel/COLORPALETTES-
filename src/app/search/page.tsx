import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { searchPalettes } from "@/lib/data";
import { SITE_NAME } from "@/lib/site";
import { PaletteGrid } from "@/components/palette-grid";
import { PaletteGridSkeleton } from "@/components/skeleton";
import { PageHeader } from "@/components/page-header";

type Props = PageProps<"/search">;

export const metadata: Metadata = {
  title: `Search Color Palettes`,
  description:
    "Search color palettes by name, tag or hex code on Color Palettes.",
  robots: { index: false, follow: true },
};

export default function SearchPage(props: Props) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Find a palette"
        title="Search palettes"
        description="Search 530,000+ color palettes by name, tag or hex code."
      />
      <Suspense fallback={<PaletteGridSkeleton />}>
        <SearchResults searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

async function SearchResults({
  searchParams,
}: Pick<Props, "searchParams">) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim() : "";

  if (!q) {
    return (
      <p className="py-12 text-base text-[var(--muted)]">
        Search by palette name, tag or hex code — try{" "}
        <Link href="/search?q=pastel" className="text-[var(--primary)] underline">
          pastel
        </Link>{" "}
        or{" "}
        <Link href="/search?q=ff6b6b" className="text-[var(--primary)] underline">
          ff6b6b
        </Link>
        .
      </p>
    );
  }

  const results = await searchPalettes(q);

  return (
    <div className="mt-4">
      <p className="mb-4 text-base text-[var(--muted)]">
        {results.length} result{results.length === 1 ? "" : "s"} for{" "}
        <span className="font-semibold text-[var(--foreground)]">
          “{q}”
        </span>
      </p>
      {results.length > 0 ? (
        <PaletteGrid palettes={results} />
      ) : (
        <p className="py-12 text-base text-[var(--muted)]">
          No palettes match “{q}”.{" "}
          <Link href="/create" className="text-[var(--primary)] underline">
            Create one →
          </Link>
        </p>
      )}
    </div>
  );
}
