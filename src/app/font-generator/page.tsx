import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { FontGenerator } from "@/components/font-generator";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: `Font Generator — Pair Fonts with Colors`,
  description: "Pair fonts with colors and generate typography combinations for your designs. Get font suggestions that match your color palette.",
  alternates: { canonical: `${SITE_URL}/font-generator` },
  openGraph: {
    title: `Font Generator — Pair Fonts with Colors`,
    description: "Pair fonts with colors and generate typography combinations for your designs.",
    url: `${SITE_URL}/font-generator`,
    siteName: SITE_NAME,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Font Generator — Pair Fonts with Colors`,
    description: "Pair fonts with colors and generate typography combinations for your designs.",
  },
};

export default function FontGeneratorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Free color tool"
        title="Font Generator"
        description="Pair fonts with colors and generate typography combinations for your designs."
      />
      <FontGenerator />
    </div>
  );
}