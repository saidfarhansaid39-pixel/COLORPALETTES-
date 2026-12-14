import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { asDate } from "@/lib/dates";
import { isProUser, planLabel } from "@/lib/subscription";
import { paddleConfigured } from "@/lib/paddle";
import { PaletteGrid } from "@/components/palette-grid";
import { CollectionVisibilityToggle } from "@/components/collection-visibility-toggle";
import { BillingPortalButton, CheckoutButton } from "@/components/billing-actions";

export const metadata: Metadata = {
  title: `Your Profile`,
  description: "Your saved palettes, published palettes and account settings.",
  robots: { index: false, follow: false },
};

type Props = {
  searchParams: Promise<{ checkout?: string; billing?: string }>;
};

export default function ProfilePage({ searchParams }: Props) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Suspense
        fallback={
          <div className="space-y-6">
            <div className="h-10 w-56 animate-pulse rounded bg-[var(--surface-soft)]" />
            <div className="h-4 w-72 animate-pulse rounded bg-[var(--surface-soft)]" />
            <PaletteGridSkeleton />
          </div>
        }
      >
        <ProfileContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function ProfileContent({ searchParams }: Props) {
  const params = await searchParams;
  const user = await getCurrentUser();
  if (!user) {
    return (
      <div className="flex flex-col items-center py-16">
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--foreground)]">
          Log in to view your profile
        </h1>
        <Link href="/login?next=/profile" className="btn btn-primary mt-6">
          Log in
        </Link>
      </div>
    );
  }

  const [created, liked, collections] = await Promise.all([
    prisma.palette.findMany({
      where: { createdById: user.id },
      include: {
        creator: { select: { username: true } },
        tags: { select: { tag: { select: { slug: true, name: true } } } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.like.findMany({
      where: { userId: user.id },
      include: {
        palette: {
          include: {
            creator: { select: { username: true } },
            tags: { select: { tag: { select: { slug: true, name: true } } } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 48,
    }),
    prisma.collection.findMany({
      where: { userId: user.id },
      include: { _count: { select: { palettes: true } } },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const likedPalettes = liked.map((l) => l.palette).filter((p) => p.isPublished);
  const pro = isProUser(user);
  const billingEnabled = paddleConfigured();

  return (
    <div>
      {params.checkout === "success" ? (
        <p role="status" className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-900 dark:border-green-900 dark:bg-green-950/40 dark:text-green-200">
          Payment received. Your Pro status will update in a moment if it hasn&apos;t already.
        </p>
      ) : null}
      {params.billing === "return" ? (
        <p role="status" className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] px-4 py-3 text-sm text-[var(--foreground)]">
          Billing settings updated.
        </p>
      ) : null}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-4xl">
              {user.username}
            </h1>
            {pro ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#f3e8ff] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.12em] text-[#7e22ce] dark:bg-[#241235] dark:text-[#d8b4fe]">
                <svg aria-hidden width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                  <path d="m12 2 2.9 6.26L21.5 9l-4.75 4.4 1.15 6.6L12 16.8 6.1 20l1.15-6.6L2.5 9l6.6-.74L12 2Z" />
                </svg>
                Pro
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-base text-[var(--muted)]">
            {user.email} ? member since {asDate(user.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/create" className="btn btn-primary btn-sm">+ New palette</Link>
          <Link href={`/user/${user.username}`} className="btn btn-secondary btn-sm">View public profile</Link>
        </div>
      </div>

      <section className="mt-8 card p-5 sm:p-6" aria-labelledby="billing-heading">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--faint)]">Plan & billing</p>
            <h2 id="billing-heading" className="mt-1 text-xl font-bold tracking-tight text-[var(--foreground)]">
              {planLabel(user)}
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {pro
                ? user.cancelAtPeriodEnd && user.currentPeriodEnd
                  ? `Your Pro plan stays active until ${asDate(user.currentPeriodEnd).toLocaleDateString()}.`
                  : user.currentPeriodEnd
                    ? `Renews on ${asDate(user.currentPeriodEnd).toLocaleDateString()}.`
                    : "Your Pro subscription is active."
                : "You're on the free plan. Pro adds optional extras and supports development."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {user.billingCustomerId ? <BillingPortalButton /> : null}
            {!pro ? (
              billingEnabled ? (
                <div className="w-full sm:w-auto sm:min-w-[12rem]">
                  <CheckoutButton interval="month" label="Upgrade to Pro" className="btn btn-primary btn-sm w-full" />
                </div>
              ) : (
                <Link href="/pricing" className="btn btn-primary btn-sm">See Pro</Link>
              )
            ) : null}
          </div>
        </div>
        {!billingEnabled && !pro ? (
          <p className="mt-3 text-[13px] text-[var(--muted)]">
            Payments aren&apos;t configured on this deployment yet. The pricing page shows setup status.
          </p>
        ) : null}
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Your palettes ({created.length})
        </h2>
        {created.length > 0 ? (
          <PaletteGrid palettes={created.map(toDTO)} />
        ) : (
          <p className="text-base text-[var(--muted)]">
            You haven&apos;t published any palettes yet.{" "}
            <Link href="/create" className="font-medium text-[var(--primary)] underline">
              Create your first one ?
            </Link>
          </p>
        )}
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Collections ({collections.length})
        </h2>
        {collections.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {collections.map((c) => (
              <div key={c.id} className="card flex items-center justify-between gap-3 px-4 py-3">
                <Link
                  href={c.isPublic ? `/collections/${user.username}/${c.slug}` : "#"}
                  className="flex min-w-0 items-center gap-2"
                >
                  <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-[var(--faint)]">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                  <span className="truncate font-semibold text-[var(--foreground)] hover:underline">{c.name}</span>
                </Link>
                <span className="ml-2 flex shrink-0 items-center gap-2">
                  <span className="text-sm text-[var(--muted)]">{c._count.palettes}</span>
                  <CollectionVisibilityToggle collectionId={c.id} isPublic={c.isPublic} />
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-base text-[var(--muted)]">Save palettes to collections to organize your favorites.</p>
        )}
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Liked palettes ({likedPalettes.length})
        </h2>
        {likedPalettes.length > 0 ? (
          <PaletteGrid palettes={likedPalettes.map(toDTO)} />
        ) : (
          <p className="text-base text-[var(--muted)]">Tap the heart on any palette to save it here.</p>
        )}
      </section>
    </div>
  );
}

function toDTO(p: {
  id: number;
  slug: string;
  name: string;
  colors: string;
  likesCount: number;
  viewsCount: number;
  createdAt: Date;
  creator: { username: string } | null;
  tags: { tag: { slug: string; name: string } }[];
}) {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    colors: p.colors.split(",").filter(Boolean),
    likesCount: p.likesCount,
    viewsCount: p.viewsCount,
    createdAt: p.createdAt,
    tags: p.tags.map((t) => ({ slug: t.tag.slug, name: t.tag.name })),
    creatorUsername: p.creator?.username ?? null,
  };
}

function PaletteGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-48 animate-pulse rounded-xl bg-[var(--surface-soft)]" />
      ))}
    </div>
  );
}
