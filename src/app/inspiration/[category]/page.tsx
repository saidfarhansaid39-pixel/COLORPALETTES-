import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { VISUAL_PALETTE_CATEGORIES, getPublishedVisualPalettesByCategory, getVisualCategoryBySlug } from '@/lib/visual-palettes';
import { SITE_URL, SITE_NAME } from '@/lib/site';
import { JsonLd, breadcrumbJsonLd } from '@/lib/seo';

type Props = { params: Promise<{ category: string }> };

export async function generateStaticParams() {
  return VISUAL_PALETTE_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const cat = getVisualCategoryBySlug(category);
  if (!cat) return {};
  const title = `${cat.intent} — Visual Inspiration & Hex Codes`;
  const description = cat.description;
  const url = `${SITE_URL}/inspiration/${cat.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, type: 'website', images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: cat.intent }] },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE_URL}/opengraph-image`] },
  };
}

export default async function InspirationCategoryPage({ params }: Props) {
  const { category } = await params;
  const cat = getVisualCategoryBySlug(category);
  if (!cat) notFound();
  const palettes = getPublishedVisualPalettesByCategory(cat.slug);
  const others = VISUAL_PALETTE_CATEGORIES.filter((c) => c.slug !== cat.slug);

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: cat.intent,
    description: cat.description,
    url: `${SITE_URL}/inspiration/${cat.slug}`,
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: palettes.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.title,
        url: `${SITE_URL}/inspiration/palette/${p.slug}`,
      })),
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd data={breadcrumbJsonLd([{ name: 'Inspiration', href: '/inspiration' }, { name: cat.name, href: `/inspiration/${cat.slug}` }])} />
      <JsonLd data={itemList} />
      <nav aria-label="Breadcrumb" className="text-sm text-[var(--muted)]">
        <Link href="/inspiration" className="hover:underline">Inspiration</Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--foreground)]">{cat.name}</span>
      </nav>
      <header className="mt-4 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Category</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-5xl">{cat.intent}</h1>
        <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">{cat.description}</p>
      </header>

      <section aria-labelledby="palettes-heading" className="mt-12">
        <h2 id="palettes-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Palettes in this category</h2>
        {palettes.length === 0 ? (
          <p className="mt-4 text-[var(--muted)]">No published palettes in this category yet.</p>
        ) : (
          <div className="mt-5 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {palettes.map((p) => (
              <Link key={p.slug} href={`/inspiration/palette/${p.slug}`} className="group rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden hover:border-zinc-400 transition-colors">
                <div className="flex h-28">{p.colors.map((hex) => <span key={hex} style={{ backgroundColor: `#${hex}` }} className="flex-1" />)}</div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[var(--foreground)] group-hover:underline">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] line-clamp-2">{p.intro}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="related-cats" className="mt-14">
        <h2 id="related-cats" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Other inspiration categories</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {others.map((c) => (
            <Link key={c.slug} href={`/inspiration/${c.slug}`} className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:border-zinc-400">
              {c.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
