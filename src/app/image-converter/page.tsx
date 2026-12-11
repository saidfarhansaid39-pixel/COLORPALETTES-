import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { ImageConverter } from "@/components/image-converter";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: `Image Converter — Convert Images to Color Palettes`,
  description: "Convert any image to a beautiful color palette using AI-powered color extraction. Get hex, RGB and HSL codes from your photos.",
  alternates: { canonical: `${SITE_URL}/image-converter` },
  openGraph: {
    title: `Image Converter — Convert Images to Color Palettes`,
    description: "Convert any image to a beautiful color palette using AI-powered color extraction.",
    url: `${SITE_URL}/image-converter`,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Image Converter — Convert Images to Color Palettes`,
    description: "Convert any image to a beautiful color palette using AI-powered color extraction.",
  },
};

export default function ImageConverterPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Free color tool"
        title="Image Converter"
        description="Convert any image to a beautiful color palette using AI-powered color extraction."
      />
      <ImageConverter />
    </div>
  );
}