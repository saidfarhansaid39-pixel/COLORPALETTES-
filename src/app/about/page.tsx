import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { breadcrumbJsonLd, faqJsonLd, organizationJsonLd, JsonLd } from "@/lib/seo";
import { ABOUT_SEO } from "@/lib/seo-data";
import {
  ColorFamilyLinks,
  StyleLinks,
  IndustryLinks,
} from "@/components/related-links";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: `About`,
  description: `About ${SITE_NAME} — hand-picked color palettes, hex codes and color schemes for designers and developers.`,
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: "About", href: "/about" }])} />
      <JsonLd data={faqJsonLd(ABOUT_SEO.faqs)} />

      <article>
        <PageHeader
          eyebrow="About us"
          title="About Color Palettes"
          description="Hand-picked color palettes, hex codes and color schemes for designers and developers."
        />

        <div className="prose-body max-w-3xl">
          {ABOUT_SEO.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <section className="mt-14 max-w-3xl">
          <h2 className="mb-4 text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Frequently asked questions
          </h2>
          <div className="card divide-y divide-[var(--border)] overflow-hidden">
            {ABOUT_SEO.faqs.map((faq, i) => (
              <details key={i} className="group p-5">
                <summary className="cursor-pointer font-semibold text-[var(--foreground)]">
                  {faq.q}
                </summary>
                <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>
      </article>

      <ColorFamilyLinks />
      <StyleLinks />
      <IndustryLinks />
    </div>
  );
}
