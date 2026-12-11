import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { CollageMaker } from "@/components/collage-maker";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: `Collage Maker — Create Color Palette Collages`,
  description: "Create beautiful collages with your favorite color palettes and designs. Mix and match palettes to create stunning visual compositions.",
  alternates: { canonical: `${SITE_URL}/collage-maker` },
  openGraph: {
    title: `Collage Maker — Create Color Palette Collages`,
    description: "Create beautiful collages with your favorite color palettes and designs.",
    url: `${SITE_URL}/collage-maker`,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Collage Maker — Create Color Palette Collages`,
    description: "Create beautiful collages with your favorite color palettes and designs.",
  },
};

export default function CollageMakerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Free color tool"
        title="Collage Maker"
        description="Create beautiful collages with your favorite color palettes and designs."
      />
      <CollageMaker />
    </div>
  );
}