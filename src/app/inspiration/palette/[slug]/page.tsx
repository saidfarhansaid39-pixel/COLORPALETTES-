import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  VISUAL_PALETTES,
  getPublishedVisualPalettes,
  getVisualPaletteBySlug,
  getVisualCategoryBySlug,
  VISUAL_PALETTE_CATEGORIES,
} from '@/lib/visual-palettes';
import { SITE_URL, SITE_NAME } from '@/lib/site';
import { JsonLd, breadcrumbJsonLd } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getPublishedVisualPalettes().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getVisualPaletteBySlug(slug);
  if (!p) return {};
  const url = `${SITE_URL}/inspiration/palette/${p.slug}`;
  const indexable = p.status === 'published';
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: { canonical: url },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title: p.metaTitle,
      description: p.metaDescription,
      url,
      siteName: SITE_NAME,
      type: 'article',
      images: p.images[0] ? [{ url: p.images[0].src, width: p.images[0].width, height: p.images[0].height, alt: p.images[0].alt }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: p.metaTitle,
      description: p.metaDescription,
      images: p.images[0] ? [p.images[0].src] : [],
    },
  };
}

export default async function InspirationPalettePage({ params }: Props) {
  const { slug } = await params;
  const p = getVisualPaletteBySlug(slug);
  if (!p) notFound();
  // Drafts are not indexable, but still renderable by direct URL for review.
  const category = getVisualCategoryBySlug(p.categorySlug);
  const related = p.relatedSlugs.map((s) => getVisualPaletteBySlug(s)).filter((x): x is NonNullable<typeof x> => Boolean(x) && x?.status === 'published');
  const sameCategory = getPublishedVisualPalettes().filter((x) => x.categorySlug === p.categorySlug && x.slug !== p.slug).slice(0, 3);
  const relatedCategories = VISUAL_PALETTE_CATEGORIES.filter((c) => c.slug !== p.categorySlug).slice(0, 4);
  const url = `${SITE_URL}/inspiration/palette/${p.slug}`;

  const webPageLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: p.metaTitle,
    description: p.metaDescription,
    url,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
    primaryImageOfPage: p.images[0] ? { '@type': 'ImageObject', url: p.images[0].src, width: p.images[0].width, height: p.images[0].height, caption: p.images[0].caption } : undefined,
  };

  const imageLd = p.images.map((img) => ({
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    contentUrl: img.src,
    url: img.src,
    width: img.width,
    height: img.height,
    caption: img.caption,
    name: img.alt,
    description: img.caption,
    representativeOfPage: true,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd data={breadcrumbJsonLd([
        { name: 'Inspiration', href: '/inspiration' },
        ...(category ? [{ name: category.name, href: `/inspiration/${category.slug}` }] : []),
        { name: p.title, href: `/inspiration/palette/${p.slug}` },
      ])} />
      <JsonLd data={webPageLd} />
      {imageLd.map((img, i) => <JsonLd key={i} data={img} />)}

      <nav aria-label="Breadcrumb" className="text-sm text-[var(--muted)]">
        <Link href="/inspiration" className="hover:underline">Inspiration</Link>
        <span className="mx-2">/</span>
        {category && (<><Link href={`/inspiration/${category.slug}`} className="hover:underline">{category.name}</Link><span className="mx-2">/</span></>)}
        <span className="text-[var(--foreground)]">{p.title}</span>
      </nav>

      {p.status !== 'published' && (
        <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Draft preview — this page is marked <strong>noindex</strong> until published.
        </div>
      )}

      <header className="mt-5 max-w-4xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">{category?.intent ?? 'Visual palette'}</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-5xl">{p.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-[var(--muted)]">{p.intro}</p>
      </header>

      <section aria-label="Palette colors" className="mt-8">
        <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
          <div className="flex h-40 sm:h-56">
            {p.colors.map((hex) => (
              <div key={hex} className="group relative flex-1" style={{ backgroundColor: `#${hex}` }}>
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-md bg-black/45 px-2 py-1 text-xs font-semibold text-white opacity-90">
                  #{hex}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.colors.map((hex) => (
            <span key={hex} className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-sm text-[var(--foreground)]">
              <span className="h-4 w-4 rounded-full border border-black/10" style={{ backgroundColor: `#${hex}` }} />
              #{hex}
            </span>
          ))}
        </div>
      </section>

      <section aria-labelledby="images-heading" className="mt-14">
        <h2 id="images-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Real-world application</h2>
        <p className="mt-2 max-w-3xl text-[var(--muted)]">These photos show how similar tones can appear in real settings. Use them as visual reference when applying the palette.</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {p.images.map((img, i) => (
            <figure key={img.src} className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]">
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                priority={i === 0}
                loading={i === 0 ? 'eager' : 'lazy'}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full object-cover"
              />
              <figcaption className="p-4 text-sm leading-relaxed text-[var(--muted)]">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="why-heading">
          <h2 id="why-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Why these colors work together</h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">{p.whyItWorks}</p>
        </section>
        <section aria-labelledby="how-heading">
          <h2 id="how-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">How to use this palette</h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">{p.howToUse}</p>
        </section>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <section aria-labelledby="contexts-heading" className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <h2 id="contexts-heading" className="text-xl font-bold text-[var(--foreground)]">Suitable design contexts</h2>
          <ul className="mt-4 space-y-2 text-[var(--muted)]">
            {p.designContexts.map((item) => <li key={item} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 rounded-full bg-zinc-400" /><span>{item}</span></li>)}
          </ul>
        </section>
        <section aria-labelledby="examples-heading" className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <h2 id="examples-heading" className="text-xl font-bold text-[var(--foreground)]">Practical examples</h2>
          <ul className="mt-4 space-y-2 text-[var(--muted)]">
            {p.practicalExamples.map((item) => <li key={item} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 rounded-full bg-zinc-400" /><span>{item}</span></li>)}
          </ul>
        </section>
        <section aria-labelledby="recs-heading" className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">
          <h2 id="recs-heading" className="text-xl font-bold text-[var(--foreground)]">Complementary recommendations</h2>
          <ul className="mt-4 space-y-2 text-[var(--muted)]">
            {p.complementaryRecommendations.map((item) => <li key={item} className="flex gap-2"><span aria-hidden className="mt-2 h-1.5 w-1.5 rounded-full bg-zinc-400" /><span>{item}</span></li>)}
          </ul>
        </section>
      </div>

      <section aria-labelledby="related-heading" className="mt-14">
        <h2 id="related-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Related palettes</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...related, ...sameCategory.filter((x) => !related.some((r) => r.slug === x.slug))].slice(0, 3).map((r) => (
            <Link key={r.slug} href={`/inspiration/palette/${r.slug}`} className="rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden hover:border-zinc-400 transition-colors">
              <div className="flex h-16">{r.colors.map((hex) => <span key={hex} style={{ backgroundColor: `#${hex}` }} className="flex-1" />)}</div>
              <div className="p-4">
                <p className="font-semibold text-[var(--foreground)]">{r.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="related-cats-heading" className="mt-12">
        <h2 id="related-cats-heading" className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Related categories</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {category && <Link href={`/inspiration/${category.slug}`} className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:border-zinc-400">{category.name}</Link>}
          {relatedCategories.map((c) => (
            <Link key={c.slug} href={`/inspiration/${c.slug}`} className="rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:border-zinc-400">{c.name}</Link>
          ))}
        </div>
      </section>
    </div>
  );
}
