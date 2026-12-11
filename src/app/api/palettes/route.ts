import { NextRequest, NextResponse } from "next/server";
import { updateTag } from "next/cache";
import { z } from "zod";
import { getPalettes } from "@/lib/data";
import { getSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { normalizeHex, slugify } from "@/lib/color";

const createPaletteSchema = z.object({
  name: z.string().min(2).max(60),
  colors: z
    .string()
    .min(1)
    .refine((v) => v.split(",").every((c) => normalizeHex(c))),
  tags: z.string().max(120).optional().default(""),
});

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  const sort = searchParams.get("sort");
  const validSort = ["new", "popular", "trending", "random"].includes(sort ?? "")
    ? (sort as "new" | "popular" | "trending" | "random")
    : "new";

  const period = searchParams.get("period");
  const validPeriod = ["week", "month", "year", "all"].includes(period ?? "")
    ? (period as "week" | "month" | "year" | "all")
    : "all";

  const tag = searchParams.get("tag") ?? undefined;
  const family = searchParams.get("family") ?? undefined;
  const tags = searchParams.getAll("tags").filter(Boolean);

  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const pageSize = Math.min(
    100,
    Math.max(1, Number(searchParams.get("pageSize")) || 24),
  );

  const result = await getPalettes({
    sort: validSort,
    period: validPeriod,
    tag,
    family,
    tags,
    page,
    pageSize,
  });

  return NextResponse.json(result);
}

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

  const parsed = createPaletteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid palette" },
      { status: 400 },
    );
  }

  const { name, colors, tags } = parsed.data;
  const normalizedColors = colors.split(",").map((c) => normalizeHex(c)!);
  const tagNames = tags
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 6);

  const palette = await prisma.palette.create({
    data: {
      name,
      slug: slugify(name),
      colors: normalizedColors.join(","),
      colorCount: normalizedColors.length,
      createdById: session.userId,
      tags: {
        create: tagNames.map((t) => ({
          tag: {
            connectOrCreate: {
              where: { slug: slugify(t) },
              create: { name: t, slug: slugify(t) },
            },
          },
        })),
      },
    },
  });

  updateTag("palettes");

  return NextResponse.json(
    { id: palette.id, slug: palette.slug, name: palette.name },
    { status: 201 },
  );
}
