import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { CollageMaker } from "@/components/collage-maker";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedTools } from "@/components/related-links";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, howToJsonLd, webApplicationJsonLd } from "@/lib/seo";

const title = "Collage Maker — Create Color Palette Collages";
const description = "Create simple color palette collages by combining palettes and colors. Use it to compare combinations and build visual mood boards.";

const faqs = [
  {
    q: "What can I make with the Collage Maker?",
    a: "You can combine colors and palettes into a simple visual collage to compare combinations or create a quick mood board.",
  },
  {
    q: "Is the Collage Maker free to use?",
    a: "Yes. The tool is available to use in your browser.",
  },
  {
    q: "Can I use the collages in my design work?",
    a: "Yes. You can use the color combinations and exported visuals as references for your own projects.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/collage-maker` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/collage-maker`,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function CollageMakerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd data={webApplicationJsonLd({ slug: "collage-maker", title: "Collage Maker", description })} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Collage Maker", href: "/collage-maker" }])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={howToJsonLd({
          name: "How to create a color palette collage",
          description,
          url: "/collage-maker",
          steps: [
            "Select the palettes or colors you want to combine.",
            "Arrange them into a collage layout.",
            "Use the result as a mood board or color reference.",
          ],
        })}
      />
      <Breadcrumbs items={[{ name: "Collage Maker", href: "/collage-maker" }]} />
      <PageHeader
        eyebrow="Free color tool"
        title="Collage Maker"
        description="Combine palettes into a simple collage to compare colors and build mood boards."
      />
      <CollageMaker />

      <section className="mt-12 max-w-3xl" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="mb-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Collage Maker — Frequently asked questions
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

      <RelatedTools exclude="collage-maker" />
    </div>
  );
}
