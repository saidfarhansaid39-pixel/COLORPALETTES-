import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ImageRecolor } from "@/components/image-recolor";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedTools } from "@/components/related-links";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, howToJsonLd, webApplicationJsonLd } from "@/lib/seo";

const title = "Image Recolor — Recolor Artwork with New Palettes";
const description = "Recolor artwork and images with a new palette. Upload your image, apply different colors, and preview the result before exporting.";

const faqs = [
  {
    q: "What is the Image Recolor tool?",
    a: "Image Recolor lets you apply a different color palette to an uploaded image so you can preview alternative color schemes for artwork, graphics, or design concepts.",
  },
  {
    q: "What images work best?",
    a: "Images with clear shapes and distinct colors are easiest to recolor. Simple illustrations, icons, and graphics usually produce the clearest results.",
  },
  {
    q: "Do I need to create an account?",
    a: "No. You can use the tool directly in your browser.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/image-recolor` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/image-recolor`,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function ImageRecolorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd data={webApplicationJsonLd({ slug: "image-recolor", title: "Image Recolor", description })} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Image Recolor", href: "/image-recolor" }])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={howToJsonLd({
          name: "How to recolor an image",
          description,
          url: "/image-recolor",
          steps: [
            "Upload the image or artwork you want to recolor.",
            "Choose or apply a new color palette.",
            "Preview the result and download or copy the colors you need.",
          ],
        })}
      />
      <Breadcrumbs items={[{ name: "Image Recolor", href: "/image-recolor" }]} />
      <PageHeader
        eyebrow="Free color tool"
        title="Image Recolor"
        description="Try new color palettes on your artwork and preview the result in seconds."
      />
      <ImageRecolor />

      <section className="mt-12 max-w-3xl" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="mb-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Image Recolor — Frequently asked questions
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

      <RelatedTools exclude="image-recolor" />
    </div>
  );
}
