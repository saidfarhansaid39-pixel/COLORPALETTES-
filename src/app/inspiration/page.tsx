import type { Metadata } from 'next';
import Link from 'next/link';
import { VISUAL_PALETTE_CATEGORIES, getPublishedVisualPalettes } from '@/lib/visual-palettes';
import { SITE_URL, SITE_NAME } from '@/lib/site';
import { JsonLd, breadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Color Palette Inspiration Library — Real-World Visual Palettes',
  description: 'Browse visual color palette inspiration for weddings, branding, websites, interiors, packaging, seasons, and aesthetic projects. Each palette includes hex codes and real-world application ideas.',
  alternates: { canonical: `${SITE_URL}/inspiration` },
  openGraph: {
    title: 'Color Palette Inspiration Library',
    description: 'Visual color palette inspiration with hex codes, real-world examples, and practical design guidance.',
    url: `${SITE_URL}/inspiration`,
    siteName: SITE_NAME,
    type: 'website',
    images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: 'Color Palette Inspiration Library' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Color Palette Inspiration Library',
    description: 'Visual color palette inspiration with hex codes, real-world examples, and practical design guidance.',
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function InspirationIndexPage() {
  const palettes = getPublishedVisualPalettes();
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Inspiration', href: '/inspiration' }])} />
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Visual library</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-5xl">Color palette inspiration</h1>
        <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">
          Explore curated color palettes for real design contexts. Every page includes hex codes, usage guidance, and real-world application examples.
        </p>
      </header>

      <section aria-labelledby="intent-heading" className="mt-12">
        <h2 id="intent-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Browse by intent</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VISUAL_PALETTE_CATEGORIES.map((cat) => (
            <Link key={cat.slug} href={`/inspiration/${cat.slug}`} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 hover:border-zinc-400 transition-colors">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--faint)]">{cat.intent}</p>
              <h3 className="mt-2 text-xl font-bold text-[var(--foreground)]">{cat.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="palettes-heading" className="mt-14">
        <h2 id="palettes-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Curated palettes</h2>
        <div className="mt-5 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {palettes.map((p) => (
            <Link key={p.slug} href={`/inspiration/palette/${p.slug}`} className="group rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden hover:border-zinc-400 transition-colors">
              <div className="flex h-28">
                {p.colors.map((hex) => (
                  <span key={hex} style={{ backgroundColor: `#${hex}` }} className="flex-1" />
                ))}
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--faint)]">{VISUAL_PALETTE_CATEGORIES.find(c=>c.slug===p.categorySlug)?.name}</p>
                <h3 className="mt-2 text-lg font-bold text-[var(--foreground)] group-hover:underline">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] line-clamp-2">{p.intro}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
