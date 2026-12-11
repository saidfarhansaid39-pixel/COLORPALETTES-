import { NextRequest, NextResponse } from "next/server";
import { updateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSession, getVisitorId } from "@/lib/session";

type RouteContext = { params: Promise<{ id: string }> };

export async function POST(_request: NextRequest, { params }: RouteContext) {
  const { id: idParam } = await params;
  const match = idParam.match(/^(\d+)/);
  if (!match) return NextResponse.json({ error: "Invalid palette id" }, { status: 400 });
  const paletteId = Number(match[1]);

  const exists = await prisma.palette.findUnique({
    where: { id: paletteId },
    select: { id: true },
  });
  if (!exists) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const session = await getSession();

  if (session) {
    const existing = await prisma.like.findUnique({
      where: { paletteId_userId: { paletteId, userId: session.userId } },
    });

    if (existing) {
      await prisma.like.delete({ where: { id: existing.id } });
      const updated = await prisma.palette.update({
        where: { id: paletteId },
        data: { likesCount: { decrement: 1 } },
        select: { likesCount: true },
      });
      updateTag("palettes");
      return NextResponse.json({ liked: false, count: Math.max(0, updated.likesCount) });
    }

    await prisma.like.create({ data: { paletteId, userId: session.userId } });
    const updated = await prisma.palette.update({
      where: { id: paletteId },
      data: { likesCount: { increment: 1 } },
      select: { likesCount: true },
    });
    updateTag("palettes");
    return NextResponse.json({ liked: true, count: updated.likesCount });
  }

  const visitorId = await getVisitorId();
  const existing = await prisma.like.findUnique({
    where: { paletteId_sessionId: { paletteId, sessionId: visitorId } },
  });

  if (existing) {
    await prisma.like.delete({ where: { id: existing.id } });
    const updated = await prisma.palette.update({
      where: { id: paletteId },
      data: { likesCount: { decrement: 1 } },
      select: { likesCount: true },
    });
    updateTag("palettes");
    return NextResponse.json({ liked: false, count: Math.max(0, updated.likesCount) });
  }

  await prisma.like.create({ data: { paletteId, sessionId: visitorId } });
  const updated = await prisma.palette.update({
    where: { id: paletteId },
    data: { likesCount: { increment: 1 } },
    select: { likesCount: true },
  });
  updateTag("palettes");
  return NextResponse.json({ liked: true, count: updated.likesCount });
}
