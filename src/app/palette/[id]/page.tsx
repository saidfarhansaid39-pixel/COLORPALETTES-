import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPaletteById } from "@/lib/data";
import { paletteMetadata } from "@/lib/seo";
import { PaletteDetail } from "@/components/palette-detail";

type Props = PageProps<"/palette/[id]">;

export const instant = false;

function parseParam(idParam: string): number | null {
  const match = idParam.match(/^(\d+)/);
  if (!match) return null;
  const id = Number(match[1]);
  return Number.isFinite(id) ? id : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id: idParam } = await params;
  const id = parseParam(idParam);
  if (id === null) return {};
  const palette = await getPaletteById(id);
  if (!palette) return {};
  return paletteMetadata(palette);
}

export default async function PalettePage(props: Props) {
  const { id: idParam } = await props.params;
  const id = parseParam(idParam);
  if (id === null) notFound();
  const palette = await getPaletteById(id);
  if (!palette) notFound();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <div className="h-8 w-72 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800" />
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-64 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800"
              />
            ))}
          </div>
        </div>
      }
    >
      <PaletteDetail palette={palette} />
    </Suspense>
  );
}
