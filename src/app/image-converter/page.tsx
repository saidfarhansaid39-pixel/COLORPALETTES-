import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ImageConverter } from "@/components/image-converter";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedTools } from "@/components/related-links";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, howToJsonLd, webApplicationJsonLd } from "@/lib/seo";

const title = "Image Converter — Convert Images to Color Palettes";
const description = "Convert any image into a color palette. Upload a photo to extract dominant colors and copy hex, RGB, and HSL values for your design projects.";

const faqs = [
  {
    q: "What does the Image Converter do?",
    a: "It analyzes an uploaded image and extracts a set of dominant colors you can use as a palette. You can copy the color values for use in design tools, websites, or branding work.",
  },
  {
    q: "Which image formats can I upload?",
    a: "Common web image formats such as JPEG, PNG, and WebP are supported. For best results, use a clear image with distinct colors.",
  },
  {
    q: "Can I use the extracted colors in my projects?",
    a: "Yes. The extracted color values (hex, RGB, HSL) can be used in your own design and development projects.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/image-converter` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/image-converter`,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function ImageConverterPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd data={webApplicationJsonLd({ slug: "image-converter", title: "Image Converter", description })} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Image Converter", href: "/image-converter" }])} />
      <JsonLd data={faqJsonLd(faqs)} />
      <JsonLd
        data={howToJsonLd({
          name: "How to convert an image to a color palette",
          description,
          url: "/image-converter",
          steps: [
            "Upload an image from your device.",
            "Review the extracted colors and palette.",
            "Copy the hex, RGB, or HSL values you want to use.",
          ],
        })}
      />
      <Breadcrumbs items={[{ name: "Image Converter", href: "/image-converter" }]} />
      <PageHeader
        eyebrow="Free color tool"
        title="Image Converter"
        description="Convert any image into a usable color palette and copy the color codes."
      />
      <ImageConverter />

      <section className="mt-12 max-w-3xl" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="mb-4 font-display text-2xl font-bold tracking-tight text-[var(--foreground)]">
          Image Converter — Frequently asked questions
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

      <RelatedTools exclude="image-converter" />
    </div>
  );
}
