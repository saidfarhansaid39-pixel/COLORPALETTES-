import { NextRequest, NextResponse } from "next/server";
import { updateTag } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import { slugify } from "@/lib/color";

const createCollectionSchema = z.object({
  name: z.string().min(1).max(40),
  isPublic: z.boolean().optional().default(true),
});

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = createCollectionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid collection" },
      { status: 400 },
    );
  }

  const { name, isPublic } = parsed.data;
  const slug = slugify(name);

  const existing = await prisma.collection.findUnique({
    where: { userId_slug: { userId: session.userId, slug } },
  });
  if (existing) {
    return NextResponse.json({ error: "You already have a collection with this name" }, { status: 409 });
  }

  const collection = await prisma.collection.create({
    data: { userId: session.userId, name, slug, isPublic },
  });
  updateTag("collections");

  return NextResponse.json(
    { id: collection.id, name: collection.name, slug: collection.slug, isPublic: collection.isPublic },
    { status: 201 },
  );
}
