import { Suspense } from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import { homeMetadata, webSiteJsonLd, organizationJsonLd, siteNavigationJsonLd, faqJsonLd, JsonLd } from "@/lib/seo";
import { HOME_SEO } from "@/lib/seo-data";
import { getFeaturedPalettes } from "@/lib/data";
import { PaletteFeed } from "@/components/palette-feed";
import { PaletteCard } from "@/components/palette-card";
import { HeroGenerator } from "@/components/hero-generator";
import { PaletteWaterfall } from "@/components/palette-waterfall";
import { TOOLS, toolUrl } from "@/lib/tools";
import { ColorFamilyLinks, StyleLinks } from "@/components/related-links";
import { SocialProof } from "@/components/social-proof";
import { ColorOfTheDay } from "@/components/color-of-the-day";
import { AppDownloads } from "@/components/app-downloads";

const ColorBot = dynamic(() => import("@/components/color-bot").then(m => m.ColorBot), {
  loading: () => <div className="h-64 animate-pulse rounded-2xl bg-[var(--surface-soft)]" />,
});

export const metadata: Metadata = homeMetadata();

const TOOL_COLORS = [
  "is-cyan",
  "is-blue",
  "is-purple",
  "is-pink",
  "is-red",
  "is-orange",
  "is-yellow",
  "is-green",
  "is-teal",
] as const;

const RESOURCES = [
  {
    title: "Color Palette Generator",
    text: "Create beautiful color palettes instantly with the fastest palette tool on the web.",
    href: "/color-palette-generator",
    cta: "Start generating",
  },
  {
    title: "Color Schemes",
    text: "Browse 530,000+ color schemes and combinations for your next project.",
    href: "/palettes",
    cta: "Browse schemes",
  },
  {
    title: "Hex Code Finder",
    text: "Find the hex code, RGB and HSL values for any color.",
    href: "/color-name-finder",
    cta: "Find a hex code",
  },
  {
    title: "Gradient Library",
    text: "Ready-to-use gradients, or build your own with the gradient maker.",
    href: "/gradients",
    cta: "Explore gradients",
  },
  {
    title: "Industry Palettes",
    text: "Curated palettes for SaaS, ecommerce, real estate, fashion and more.",
    href: "/color-palettes",
    cta: "See industry palettes",
  },
  {
    title: "Trending Palettes",
    text: "See the color palettes designers are reaching for right now.",
    href: "/trending",
    cta: "See what's trending",
  },
];

export default function HomePage(props: PageProps<"/">) {
  const tools = TOOLS.filter((t) => t.slug !== "brand-color-palette").slice(0, 9);

  return (
    <div>
      <JsonLd data={webSiteJsonLd()} />
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={siteNavigationJsonLd()} />
      <JsonLd data={faqJsonLd(HOME_SEO.faqs)} />

      {/* Hero */}
      <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24 lg:pt-20">
        <div className="animate-fade-up">
          <h1 className="hero-title text-rainbow">
            The super fast
            <br />
            color palettes
            <br />
            generator!
          </h1>
          <p className="hero-sub mt-6">
            Create harmonious color palettes in one click, read every HEX, RGB
            and HSL value, check WCAG contrast, and export straight to CSS,
            Tailwind or Figma.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/color-palette-generator" className="btn btn-primary">
              Generate color palettes
            </Link>
            <Link href="/palettes" className="btn btn-secondary">
              Browse color palettes
            </Link>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-[var(--border)] pt-6">
            {[
              ["531k+", "curated palettes"],
              [`${TOOLS.length}`, "free color tools"],
              ["WCAG", "contrast built in"],
            ].map(([n, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-xl font-bold tracking-tight text-[var(--foreground)]">
                  {n}
                </dd>
                <dd className="mt-0.5 text-xs text-[var(--muted)]">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="animate-fade-up delay-2">
          <div className="mb-3 flex items-center justify-between">
            <span className="section-label flex items-center gap-2">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[var(--primary)]" aria-hidden />
              Palette stream
            </span>
            <span className="text-xs text-[var(--faint)]">Always in motion</span>
          </div>
          <PaletteWaterfall />
        </div>
      </section>

      <SocialProof />

      {/* Live generator */}
      <section
        aria-labelledby="live-generator-heading"
        className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6"
      >
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-label mb-2">Try it live</p>
              <h2 id="live-generator-heading" className="section-title">
                Generate a palette right here
              </h2>
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--faint)]">
              Press Space to shuffle · click a color to copy
            </p>
          </div>
          <HeroGenerator />
        </div>
      </section>

      {/* Tools */}
      <section
        id="tools"
        aria-labelledby="tools-heading"
        className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-label mb-2">Our tools</p>
            <h2 id="tools-heading" className="section-title">
              Everything a designer reaches for
            </h2>
          </div>
          <Link
            href="/color-palette-generator"
            className="text-sm font-semibold text-[var(--foreground)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--foreground)]"
          >
            Open the generator →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t, i) => (
            <Link
              key={t.slug}
              href={toolUrl(t.slug)}
              className={`tool-tile ${TOOL_COLORS[i % TOOL_COLORS.length]}`}
            >
              <h3>{t.label}</h3>
              <p>{t.desc}</p>
              <span className="tool-cta">
                {t.cta}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Resources */}
      <section
        aria-labelledby="resources-heading"
        className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="section-label mb-2">Discover</p>
            <h2 id="resources-heading" className="section-title">
              More useful resources
            </h2>
          </div>
          <Link
            href="/palettes"
            className="text-sm font-semibold text-[var(--foreground)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--foreground)]"
          >
            Browse all palettes →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((r, i) => {
            const colors = ["#2563EB", "#EC4899", "#F59E0B", "#10B981", "#8B5CF6", "#EF4444"];
            const color = colors[i % colors.length];
            return (
              <Link
                key={r.href}
                href={r.href}
                className="card card-hover group relative flex flex-col overflow-hidden p-6"
              >
                <div className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white shadow-sm" style={{ backgroundColor: color }}>
                  {r.title.slice(0, 1)}
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
                  {r.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                  {r.text}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color }}>
                  {r.cta} <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Search */}
      <section
        aria-labelledby="search-heading"
        className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6"
      >
        <div className="card relative overflow-hidden px-6 py-10 sm:px-10">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.18),transparent_68%)]" aria-hidden />
          <div className="pointer-events-none absolute bottom-0 right-1/4 h-40 w-40 rounded-full bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.14),transparent_70%)]" aria-hidden />
          <div className="mb-6 max-w-2xl">
            <p className="section-label mb-2">Palette finder</p>
            <h2 id="search-heading" className="section-title">
              Find the perfect palette
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Search 531,000+ palettes by name, tag or hex code.
            </p>
          </div>

          <form action="/search" method="get" role="search" className="relative max-w-2xl">
            <label htmlFor="home-palette-search" className="sr-only">
              Search color palettes
            </label>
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
              id="home-palette-search"
              name="q"
              type="search"
              required
              placeholder="Try 'pastel', 'neon' or 'ff6b6b'"
              className="field h-12 pl-10 pr-28 text-sm"
            />
            <button
              type="submit"
              className="btn btn-primary btn-sm absolute right-2 top-1/2 -translate-y-1/2"
            >
              Search
            </button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[var(--faint)]">
              Popular:
            </span>
            {["pastel", "neon", "dark", "vintage", "earth", "minimal"].map((q) => (
              <Link key={q} href={`/search?q=${q}`} className="chip capitalize">
                {q}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Color of the day */}
      <section className="mx-auto max-w-[1400px] px-4 pt-4 sm:px-6">
        <Suspense fallback={<div className="skeleton h-40 rounded-2xl" />}>
          <ColorOfTheDay />
        </Suspense>
      </section>

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <Suspense fallback={<FeaturedSkeleton />}>
          <FeaturedSection />
        </Suspense>

        <Suspense fallback={null}>
          <PaletteFeed searchParams={props.searchParams} basePath="/" />
        </Suspense>

        <ColorFamilyLinks />
        <ColorBot />
        <StyleLinks />

        <section className="mt-16 max-w-3xl" aria-labelledby="faq-heading">
          <p className="section-label mb-2">FAQ</p>
          <h2 id="faq-heading" className="section-title mb-5">
            Frequently asked questions
          </h2>
          <div className="card divide-y divide-[var(--border)] overflow-hidden">
            {HOME_SEO.faqs.map((f) => (
              <div key={f.q} className="p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[var(--foreground)]">{f.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <AppDownloads />

      {/* Payoff */}
      <section className="mx-auto max-w-[1400px] px-4 py-20 text-center sm:px-6 lg:py-28">
        <p className="payoff text-rainbow">
          Make something
          <br />
          coolorful!
        </p>
        <div className="mt-10 flex items-center justify-center gap-2" aria-hidden>
          {["#06b6d4", "#3b82f6", "#a855f7", "#ec4899", "#f97316", "#eab308", "#22c55e"].map((c, i) => (
            <span
              key={c}
              className="payoff-dot h-3 w-3 rounded-full ring-1 ring-black/5 sm:h-4 sm:w-4"
              style={{ backgroundColor: c, animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

async function FeaturedSection() {
  const featured = await getFeaturedPalettes(6);
  if (featured.length === 0) return null;

  return (
    <section className="mb-12 mt-14">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="section-label mb-2">Hand-picked</p>
          <h2 className="section-title">Featured today</h2>
        </div>
        <Link
          href="/palettes"
          className="text-sm font-semibold text-[var(--foreground)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--foreground)]"
        >
          View all →
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {featured.map((palette) => (
          <PaletteCard key={palette.id} palette={palette} />
        ))}
      </div>
    </section>
  );
}

function FeaturedSkeleton() {
  return (
    <section className="mb-12 mt-14">
      <div className="mb-5">
        <div className="h-3 w-24 rounded bg-[var(--surface-soft)]" />
        <div className="mt-3 h-7 w-48 rounded bg-[var(--surface-soft)]" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton h-56 rounded-xl" />
        ))}
      </div>
    </section>
  );
}
