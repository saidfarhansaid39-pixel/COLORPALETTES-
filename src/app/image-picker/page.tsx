import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ImagePicker } from "@/components/image-picker";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RelatedTools } from "@/components/related-links";
import { ColorFamilyLinks, StyleLinks } from "@/components/related-links";
import { PageHeader } from "@/components/page-header";
import { howToJsonLd, faqJsonLd, JsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: `Free Image Color Picker — Extract Colors from Photos Online`,
  description: `Upload any image and extract its dominant color palette instantly. Get hex, RGB and HSL codes for every color in your photo using AI-powered k-means clustering. Free, no sign-up required.`,
  alternates: { canonical: `${SITE_URL}/image-picker` },
  openGraph: {
    title: `Free Image Color Picker — Extract Colors from Photos`,
    description: `Upload any photo and instantly extract its dominant color palette with hex, RGB and HSL codes.`,
    url: `${SITE_URL}/image-picker`,
    siteName: SITE_NAME,
    type: "website",
  },
};

const faqs = [
  {
    q: "How does the image color picker work?",
    a: "The image color picker uses k-means clustering to analyze every pixel in your uploaded photo. It groups similar colors together and identifies the 5 most dominant colors, then returns their exact hex codes. All processing happens in your browser — no data is uploaded to any server.",
  },
  {
    q: "What image formats are supported?",
    a: "The tool supports JPEG, PNG and WebP formats up to 10MB. These cover virtually all photos from cameras, screenshots and web images. RAW formats and SVG are not currently supported.",
  },
  {
    q: "Can I use extracted colors commercially?",
    a: "Yes. Colors themselves are not copyrightable. The hex codes extracted from any image are free to use in any commercial or personal project, including logos, websites, branding and print materials.",
  },
  {
    q: "How accurate are the extracted colors?",
    a: "The k-means algorithm is highly accurate for photos with distinct color regions. It works best on images with clear, solid-colored areas. Very noisy or heavily filtered photos may produce less distinct results, but the dominant colors will still be representative.",
  },
  {
    q: "Is my uploaded image stored on a server?",
    a: "No. All color extraction happens entirely in your browser using the HTML5 Canvas API. Your image never leaves your device, ensuring complete privacy. Nothing is uploaded, stored or transmitted.",
  },
];

const howToSteps = [
  "Click the upload area or drag and drop your image file (JPEG, PNG or WebP up to 10MB).",
  "Wait a few seconds while the tool analyzes your image and extracts the 5 most dominant colors.",
  "Review the extracted palette showing each color as a swatch with its hex code.",
  "Click 'Use this palette' to apply the colors, or copy individual hex codes for use in your design tools.",
];

export default function ImagePickerPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd
        data={howToJsonLd({
          name: "How to Extract Colors from Any Photo",
          description:
            "Step-by-step guide to extracting dominant colors from uploaded images using the free image color picker tool.",
          steps: howToSteps,
          url: "/image-picker",
        })}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <Breadcrumbs items={[{ name: "Image Picker", href: "/image-picker" }]} />

      <PageHeader
        eyebrow="Free online tool"
        title="Image Color Picker — Extract Colors from Any Photo"
        description="Upload any photo and instantly extract its dominant color palette. Get exact hex, RGB and HSL codes for every color using AI-powered k-means clustering — completely free, no sign-up required, and 100% private (your image never leaves your browser)."
      />

      <ImagePicker />

      {/* How it works */}
      <section className="mt-12 max-w-3xl" aria-labelledby="how-it-works">
        <h2
          id="how-it-works"
          className="text-2xl font-bold tracking-tight text-[var(--foreground)]"
        >
          How the Image Color Picker Works
        </h2>
        <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--muted)]">
          <p>
            The image color picker uses a machine learning technique called
            k-means clustering to analyze every pixel in your uploaded photo.
            When you drop an image into the tool, it draws the image onto a
            hidden canvas element and reads the RGB values of each pixel. The
            algorithm then groups pixels by color similarity and identifies the
            5 most dominant colors that represent the overall palette of the
            image.
          </p>
          <p>
            Unlike simple color sampling tools that only pick one pixel at a
            time, k-means clustering considers the entire image at once. This
            means the extracted colors accurately represent the overall mood and
            color balance of the photo, not just a single point. For example, a
            sunset photo will extract warm oranges and reds from the sky, cool
            purples from the shadows, and golden tones from the light — giving
            you a complete, representative palette.
          </p>
          <p>
            The entire process happens in your browser using JavaScript and the
            HTML5 Canvas API. No image data is ever uploaded to a server, which
            means your photos remain completely private. This client-side
            approach also makes the tool extremely fast — most images are
            processed in under two seconds, regardless of file size.
          </p>
        </div>
      </section>

      {/* Use cases */}
      <section className="mt-10 max-w-3xl" aria-labelledby="use-cases">
        <h2
          id="use-cases"
          className="text-2xl font-bold tracking-tight text-[var(--foreground)]"
        >
          When to Use an Image Color Picker
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="card p-5">
            <h3 className="text-base font-semibold text-[var(--foreground)]">
              Brand Identity from Photography
            </h3>
            <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
              Extract brand colors from product photos, landscape shots or
              artwork. If you have a photo that captures the exact mood you want
              for your brand, this tool pulls the exact hex codes that make it
              work.
            </p>
          </div>
          <div className="card p-5">
            <h3 className="text-base font-semibold text-[var(--foreground)]">
              Website Design Inspiration
            </h3>
            <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
              Found a website screenshot or UI mockup you love? Upload it and
              extract the exact color palette used by the designers. Apply those
              colors directly to your own project for a professional look.
            </p>
          </div>
          <div className="card p-5">
            <h3 className="text-base font-semibold text-[var(--foreground)]">
              Social Media Graphics
            </h3>
            <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
              Create consistent social media posts by extracting colors from your
              best-performing content. Use the same palette across all posts to
              build a recognizable visual brand on Instagram, TikTok and X.
            </p>
          </div>
          <div className="card p-5">
            <h3 className="text-base font-semibold text-[var(--foreground)]">
              Interior Design &amp; Fashion
            </h3>
            <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
              Upload fabric swatches, room photos or outfit inspiration images to
              extract the exact color palette. Match paint colors, fabric tones
              and accessory shades with precision.
            </p>
          </div>
          <div className="card p-5">
            <h3 className="text-base font-semibold text-[var(--foreground)]">
              Data Visualization
            </h3>
            <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
              Build accessible chart and graph color palettes from real-world
              images. Extract 5 distinct, harmonious colors that work together
              for infographics and dashboards.
            </p>
          </div>
          <div className="card p-5">
            <h3 className="text-base font-semibold text-[var(--foreground)]">
              Print &amp; Packaging Design
            </h3>
            <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
              Match exact colors from physical samples by photographing them and
              extracting hex codes. Bridge the gap between physical inspiration
              and digital design with precise color values.
            </p>
          </div>
        </div>
      </section>

      {/* Tips section */}
      <section className="mt-10 max-w-3xl" aria-labelledby="tips">
        <h2
          id="tips"
          className="text-2xl font-bold tracking-tight text-[var(--foreground)]"
        >
          Tips for Best Results
        </h2>
        <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--muted)]">
          <p>
            <strong className="text-[var(--foreground)]">
              Use high-contrast images.
            </strong>{" "}
            Photos with distinct, separated colors produce the clearest palettes.
            An image with a red flower on a green background will extract exactly
            those two dominant colors plus supporting tones. Very monochromatic
            images (all-gray or all-blue) will produce similar-looking results
            because there is less color diversity to extract.
          </p>
          <p>
            <strong className="text-[var(--foreground)]">
              Crop before uploading.
            </strong>{" "}
            If your photo has a large area of irrelevant color (like a white
            border or sky), crop it first. The algorithm considers all pixels,
            so removing unwanted areas focuses the extraction on the colors that
            matter most.
          </p>
          <p>
            <strong className="text-[var(--foreground)]">
              Try different image types.
            </strong>{" "}
            Landscapes produce natural, earthy palettes. Product photos extract
            brand-accurate colors. Abstract art generates creative, unexpected
            combinations. Screenshots of websites and apps extract UI palettes.
            Experiment with different image types to find unexpected color
            inspiration.
          </p>
          <p>
            <strong className="text-[var(--foreground)]">
              Combine with other tools.
            </strong>{" "}
            Once you have your extracted palette, use the{" "}
            <Link
              href="/color-mixer"
              className="text-[var(--primary)] underline underline-offset-2"
            >
              color mixer
            </Link>{" "}
            to create intermediate shades, the{" "}
            <Link
              href="/color-converter"
              className="text-[var(--primary)] underline underline-offset-2"
            >
              color converter
            </Link>{" "}
            to get RGB and HSL values, or the{" "}
            <Link
              href="/color-palette-generator"
              className="text-[var(--primary)] underline underline-offset-2"
            >
              palette generator
            </Link>{" "}
            to expand your extracted colors into a full design system.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-12 max-w-3xl" aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="text-2xl font-bold tracking-tight text-[var(--foreground)]"
        >
          Frequently Asked Questions
        </h2>
        <div className="card mt-4 divide-y divide-[var(--border)] overflow-hidden">
          {faqs.map((f) => (
            <div key={f.q} className="p-5">
              <h3 className="text-base font-semibold text-[var(--foreground)]">
                {f.q}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-[var(--muted)]">
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ColorFamilyLinks />
      <StyleLinks />
      <RelatedTools />
    </div>
  );
}
