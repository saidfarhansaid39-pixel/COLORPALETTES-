import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { TailwindColorsClient } from "./client";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedTools } from "@/components/related-links";
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

const faqs = [
  { q: "What is this Tailwind CSS color palette page?", a: "It is a reference of the default Tailwind CSS color families and shades (50?950). You can browse, search, and copy hex values for use in your projects." },
  { q: "Can I copy Tailwind color hex codes here?", a: "Yes. Click a swatch to copy its hex value. You can also use the built-in Tailwind class names in your CSS framework workflow." },
  { q: "Are these the official Tailwind CSS colors?", a: "The page displays the standard Tailwind CSS color families and shade scale used by Tailwind's default palette." },
];

export const metadata: Metadata = {
  title: "Tailwind CSS Color Palette ? Preview & Browse All Colors",
  description: "Browse the complete Tailwind CSS color palette with all 22 color families and shades from 50 to 950. Click to copy hex codes and preview colors in a mock UI.",
  alternates: { canonical: `${SITE_URL}/tailwind-colors` },
  openGraph: {
    title: "Tailwind CSS Color Palette ? Preview & Browse All Colors",
    description: "Browse the complete Tailwind CSS color palette with all 22 color families and shades from 50 to 950.",
    url: `${SITE_URL}/tailwind-colors`,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tailwind CSS Color Palette ? Preview & Browse All Colors",
    description: "Browse the complete Tailwind CSS color palette with all 22 color families and shades from 50 to 950.",
  },
};

export default function TailwindColorsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <JsonLd data={breadcrumbJsonLd([{ name: "Tailwind Colors", href: "/tailwind-colors" }])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs items={[{ name: "Tailwind Colors", href: "/tailwind-colors" }]} />
      <PageHeader
        eyebrow="Reference"
        title="Tailwind CSS Color Palette"
        description="Browse every built-in Tailwind CSS color ? all 22 families from slate to rose, each with shades 50 through 950. Click any swatch to copy its hex code, or preview colors in a mock UI below."
      />

      <TailwindColorsClient />

      <section className="mt-12 max-w-3xl" aria-labelledby="tailwind-faq">
        <h2 id="tailwind-faq" className="mb-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]">Frequently asked questions</h2>
        <div className="card divide-y divide-[var(--border)] overflow-hidden">
          {faqs.map((f) => (
            <div key={f.q} className="p-5">
              <h3 className="text-base font-semibold text-[var(--foreground)]">{f.q}</h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedTools />
    </div>
  );
}
