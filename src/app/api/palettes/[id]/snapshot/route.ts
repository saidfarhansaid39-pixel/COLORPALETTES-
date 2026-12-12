import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { putPaletteSnapshot, getObjectUrl } from "@/lib/storage";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(_request: Request, { params }: RouteContext) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const { id: idParam } = await params;
  const match = idParam.match(/^(\d+)/);
  if (!match) {
    return NextResponse.json({ error: "Invalid palette id" }, { status: 400 });
  }
  const paletteId = Number(match[1]);

  const palette = await prisma.palette.findUnique({
    where: { id: paletteId },
    select: {
      id: true,
      slug: true,
      name: true,
      colors: true,
      colorCount: true,
      colorBuckets: true,
      colorFamilies: true,
      likesCount: true,
      viewsCount: true,
      isPublished: true,
      createdAt: true,
      tags: { select: { tag: { select: { name: true, slug: true } } } },
    },
  });

  if (!palette) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (!palette.isPublished) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const snapshot = {
    ...palette,
    tags: palette.tags.map((entry) => entry.tag),
    source: "colorpalettes.site",
    exportedAt: new Date().toISOString(),
  };

  try {
    const { key } = await putPaletteSnapshot(paletteId, snapshot);
    const url = await getObjectUrl(key);
    return NextResponse.json({
      ok: true,
      service: "neon-object-storage",
      bucket: "assets",
      key,
      url,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        service: "neon-object-storage",
        error: error instanceof Error ? error.message : "Upload failed",
      },
      { status: 502 },
    );
  }
}
