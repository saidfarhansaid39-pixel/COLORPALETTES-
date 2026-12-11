import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getUserPublicProfile } from "@/lib/data";
import type { UserProfileDTO } from "@/lib/data";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { asDate } from "@/lib/dates";
import { isProUser } from "@/lib/subscription";
import { PaletteGrid } from "@/components/palette-grid";
import { PaletteGridSkeleton } from "@/components/skeleton";

type Props = PageProps<"/user/[username]">;

export const instant = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const profile = await getUserPublicProfile(username);
  if (!profile) return {};
  const title = `${profile.username} — Color Palettes`;
  const description = profile.bio
    ? `${profile.bio.slice(0, 140)}`
    : `${profile.username} has published ${profile.paletteCount} color palettes on ${SITE_NAME}.`;
  const url = `${SITE_URL}/user/${username}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, type: "profile" },
  };
}

export default async function UserPage(props: Props) {
  const { username } = await props.params;
  const profile = await getUserPublicProfile(username);
  if (!profile) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Suspense
        fallback={
          <div className="space-y-4">
            <div className="h-10 w-56 animate-pulse rounded bg-[var(--surface-soft)]" />
            <div className="h-4 w-80 animate-pulse rounded bg-[var(--surface-soft)]" />
          </div>
        }
      >
        <UserHeader profile={profile} />
      </Suspense>

      <Suspense
        fallback={
          <div className="h-6 w-48 animate-pulse rounded bg-[var(--surface-soft)]" />
        }
      >
        <UserCollections profile={profile} />
      </Suspense>

      <Suspense fallback={<PaletteGridSkeleton />}>
        <UserPalettes profile={profile} />
      </Suspense>
    </div>
  );
}

function UserHeader({ profile }: { profile: UserProfileDTO }) {
  const pro = isProUser(profile);

  return (
    <header className="mb-10 flex items-center gap-5">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] text-2xl font-bold text-white">
        {profile.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={profile.image}
            alt={`${profile.username} avatar`}
            className="h-full w-full rounded-full object-cover"
          />
        ) : (
          profile.username[0].toUpperCase()
        )}
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="truncate text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-4xl">
            {profile.username}
          </h1>
          {pro ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f3e8ff] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-[#7e22ce] dark:bg-[#241235] dark:text-[#d8b4fe]">
              Pro
            </span>
          ) : null}
        </div>
        <p className="mt-1 text-base text-[var(--muted)]">
          {profile.paletteCount} palettes · member since{" "}
          {asDate(profile.createdAt).toLocaleDateString()}
        </p>
        {profile.bio && (
          <p className="mt-2 max-w-prose text-base leading-relaxed text-[var(--muted)]">
            {profile.bio}
          </p>
        )}
      </div>
    </header>
  );
}

function UserCollections({ profile }: { profile: UserProfileDTO }) {
  if (profile.collections.length === 0) return null;

  return (
    <section className="mb-10">
      <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
        Collections
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {profile.collections.map((c) => (
          <Link
            key={c.id}
            href={`/collections/${profile.username}/${c.slug}`}
            className="card card-hover flex items-center justify-between px-4 py-3"
          >
            <span className="flex min-w-0 items-center gap-2">
              <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-[var(--faint)]">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
              </svg>
              <span className="truncate font-semibold text-[var(--foreground)]">
                {c.name}
              </span>
            </span>
            <span className="ml-3 shrink-0 text-sm text-[var(--muted)]">{c.paletteCount}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function UserPalettes({ profile }: { profile: UserProfileDTO }) {
  if (profile.palettes.length === 0) {
    return (
      <p className="py-12 text-center text-base text-[var(--muted)]">
        {profile.username} hasn&apos;t published any palettes yet.
      </p>
    );
  }

  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
        Palettes ({profile.palettes.length})
      </h2>
      <PaletteGrid palettes={profile.palettes} />
    </section>
  );
}
