import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { TailwindColorsClient } from "./client";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: `Tailwind CSS Color Palette — Preview & Browse All Colors`,
  description: `Browse the complete Tailwind CSS color palette with all 22 color families and shades from 50 to 950. Click to copy hex codes, search by name, and preview colors in a mock UI. Free reference tool for developers and designers.`,
  alternates: { canonical: `${SITE_URL}/tailwind-colors` },
  openGraph: {
    title: `Tailwind CSS Color Palette — Preview & Browse All Colors`,
    description: `Browse the complete Tailwind CSS color palette with all 22 color families and shades from 50 to 950.`,
    url: `${SITE_URL}/tailwind-colors`,
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function TailwindColorsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Reference"
        title="Tailwind CSS Color Palette"
        description="Browse every built-in Tailwind CSS color — all 22 families from slate to rose, each with shades 50 through 950. Click any swatch to copy its hex code, or preview colors in a mock UI below."
      />

      <TailwindColorsClient />
    </div>
  );
}
