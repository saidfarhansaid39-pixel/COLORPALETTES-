import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ImageRecolor } from "@/components/image-recolor";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: `Image Recolor — Recolor Artwork with New Palettes`,
  description: "Recolor your artwork and designs with new color palettes using AI. Upload your design and apply new color schemes instantly.",
  alternates: { canonical: `${SITE_URL}/image-recolor` },
  openGraph: {
    title: `Image Recolor — Recolor Artwork with New Palettes`,
    description: "Recolor your artwork and designs with new color palettes using AI.",
    url: `${SITE_URL}/image-recolor`,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Image Recolor — Recolor Artwork with New Palettes`,
    description: "Recolor your artwork and designs with new color palettes using AI.",
  },
};

export default function ImageRecolorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Free color tool"
        title="Image Recolor"
        description="Recolor your artwork and designs with new color palettes using AI."
      />
      <ImageRecolor />
    </div>
  );
}