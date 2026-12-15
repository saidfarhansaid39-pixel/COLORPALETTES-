import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { FontGenerator } from "@/components/font-generator";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedTools } from "@/components/related-links";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, howToJsonLd, webApplicationJsonLd } from "@/lib/seo";

const title = "Font Generator — Pair Fonts with Colors";
const description = "Pair fonts with colors and preview typography combinations. Use it to explore readable, style-matched font and color pairings for your projects.";

const faqs = [
  {
    q: "What does the Font Generator do?",
    a: "It helps you pair fonts with colors so you can preview typography combinations and choose a direction for your design.",
  },
  {
    q: "Can I use the font and color pairings in real projects?",
    a: "Yes. You can use the suggested pairings as a starting point for websites, branding, and other design work.",
  },
  {
    q: "Is this tool free?",
    a: "Yes. The Font Generator is available to use in your browser.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/font-generator` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/font-generator`,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function FontGeneratorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd data={webApplicationJsonLd({ slug: "font-generator", title: "Font Generator", description })} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Font Generator", href: "/font-generator" }])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={howToJsonLd({
          name: "How to pair fonts with colors",
          description,
          url: "/font-generator",
          steps: [
            "Choose a color or palette direction.",
            "Review the suggested font pairing.",
            "Use the combination in your design or try another pairing.",
          ],
        })}
      />
      <Breadcrumbs items={[{ name: "Font Generator", href: "/font-generator" }]} />
      <PageHeader
        eyebrow="Free color tool"
        title="Font Generator"
        description="Pair fonts with colors and preview typography combinations for your designs."
      />
      <FontGenerator />

      <section className="mt-12 max-w-3xl" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="mb-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Font Generator — Frequently asked questions
        </h2>
        <div className="card divide-y divide-[var(--border)] overflow-hidden">
          {faqs.map((f) => (
            <div key={f.q} className="p-5">
              <h3 className="text-base font-semibold text-[var(--foreground)]">{f.q}</h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedTools exclude="font-generator" />
    </div>
  );
}
