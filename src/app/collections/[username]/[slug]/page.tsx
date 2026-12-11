import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getCollectionBySlug } from "@/lib/data";
import type { CollectionDTO } from "@/lib/data";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { PaletteGrid } from "@/components/palette-grid";
import { PaletteGridSkeleton } from "@/components/skeleton";
import { PageHeader } from "@/components/page-header";

type Props = PageProps<"/collections/[username]/[slug]">;

export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username, slug } = await params;
  const collection = await getCollectionBySlug(username, slug);
  if (!collection) return {};
  const title = `${collection.name} — Color Palette Collection by ${username}`;
  const description = `A curated collection of ${collection.paletteCount} color palettes by ${username}. Browse, copy hex codes and save your favorites.`;
  const url = `${SITE_URL}/collections/${username}/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, type: "website" },
  };
}

export default async function CollectionPage(props: Props) {
  const { username, slug } = await props.params;
  const collection = await getCollectionBySlug(username, slug);
  if (!collection) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Suspense
        fallback={
          <div className="h-10 w-72 animate-pulse rounded bg-[var(--surface-soft)]" />
        }
      >
        <CollectionHeader collection={collection} />
      </Suspense>
      <Suspense fallback={<PaletteGridSkeleton />}>
        <CollectionGrid collection={collection} />
      </Suspense>
    </div>
  );
}

function CollectionHeader({ collection }: { collection: CollectionDTO }) {
  const username = collection.ownerUsername;

  return (
    <div>
      <nav className="mb-4 flex items-center gap-1.5 text-sm text-[var(--muted)]">
        <Link href="/" className="hover:text-[var(--foreground)]">
          Home
        </Link>
        <span aria-hidden>/</span>
        <Link
          href={`/user/${username}`}
          className="hover:text-[var(--foreground)]"
        >
          {username}
        </Link>
        <span aria-hidden>/</span>
        <span className="text-[var(--foreground)]">{collection.name}</span>
      </nav>
      <PageHeader
        eyebrow="Collection"
        title={collection.name}
        description={
          <>
            {collection.paletteCount} palettes · curated by{" "}
            <Link
              href={`/user/${username}`}
              className="font-semibold text-[var(--primary)] hover:underline"
            >
              {username}
            </Link>
          </>
        }
      />
    </div>
  );
}

function CollectionGrid({ collection }: { collection: CollectionDTO }) {
  if (collection.palettes.length === 0) {
    return (
      <p className="py-12 text-center text-base text-[var(--muted)]">
        This collection is empty.
      </p>
    );
  }

  return <PaletteGrid palettes={collection.palettes} />;
}
