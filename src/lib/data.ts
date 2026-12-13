import { unstable_cache } from "next/cache";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { normalizeHex, paletteQuality } from "@/lib/color";
import type { ColorBucket } from "@/lib/color";
import type { PeriodKey, SortKey } from "@/lib/site";
import { industryRule } from "@/lib/industry-rules";

const PALETTE_INCLUDE = {
  creator: { select: { username: true } },
  tags: { select: { tag: { select: { slug: true, name: true } } } },
} as const;

export type PaletteDTO = {
  id: number;
  slug: string;
  name: string;
  colors: string[];
  likesCount: number;
  viewsCount: number;
  createdAt: Date;
  tags: { slug: string; name: string }[];
  creatorUsername: string | null;
};

export type TagDTO = {
  id: number;
  name: string;
  slug: string;
  paletteCount: number;
};

export type CollectionDTO = {
  id: number;
  name: string;
  slug: string;
  isPublic: boolean;
  createdAt: Date;
  ownerUsername: string;
  paletteCount: number;
  palettes: PaletteDTO[];
};

export type UserProfileDTO = {
  username: string;
  image: string | null;
  bio: string | null;
  createdAt: Date;
  plan: string;
  subscriptionStatus: string | null;
  paletteCount: number;
  palettes: PaletteDTO[];
  collections: CollectionDTO[];
};

function toPaletteDTO(
  p: {
    id: number;
    slug: string;
    name: string;
    colors: string;
    likesCount: number;
    viewsCount: number;
    createdAt: Date;
    creator: { username: string } | null;
    tags: { tag: { slug: string; name: string } }[];
  },
): PaletteDTO {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    colors: p.colors.split(",").filter(Boolean),
    likesCount: p.likesCount,
    viewsCount: p.viewsCount,
    createdAt: p.createdAt,
    tags: p.tags.map((t) => ({ slug: t.tag.slug, name: t.tag.name })),
    creatorUsername: p.creator?.username ?? null,
  };
}

function daysAgo(days: number) {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

function periodToSince(period: PeriodKey): Date | null {
  if (period === "week") return daysAgo(7);
  if (period === "month") return daysAgo(30);
  if (period === "year") return daysAgo(365);
  return null;
}

export const getPalettes = unstable_cache(
  async ({
    sort = "new",
    tag,
    colors,
    family,
    tags,
    period = "all",
    colorCount,
    page = 1,
    pageSize = 24,
  }: {
    sort?: SortKey;
    tag?: string;
    colors?: ColorBucket[];
    family?: string;
    tags?: string[];
    period?: PeriodKey;
    colorCount?: number;
    page?: number;
    pageSize?: number;
  } = {}): Promise<{ palettes: PaletteDTO[]; total: number; page: number; pageSize: number }> => {
    const where: Prisma.PaletteWhereInput = { isPublished: true };
    let tagIds: number[] | null = null;
    if (tag || tags?.length) {
      const slugs = tag ? [tag, ...(tags ?? [])] : tags;
      const tagRows = await prisma.tag.findMany({
        where: { slug: { in: slugs } },
        select: { id: true },
      });
      if (tagRows.length === 0) {
        return { palettes: [], total: 0, page, pageSize };
      }
      const links = await prisma.paletteTag.findMany({
        where: { tagId: { in: tagRows.map((t) => t.id) } },
        select: { paletteId: true },
      });
      if (links.length === 0) {
        return { palettes: [], total: 0, page, pageSize };
      }
      tagIds = [...new Set(links.map((l) => l.paletteId))];
    }
    const intersectIds = (...lists: (number[] | null)[]): number[] | null => {
      const base = lists.find((l) => l !== null);
      if (!base) return null;
      const sets = lists.filter((l) => l !== null).map((l) => new Set(l!));
      return base.filter((id) => sets.every((s) => s.has(id)));
    };
  if (colors?.length) {
    where.OR = colors.map((bucket) => ({ colorBuckets: { contains: bucket } }));
  }
  if (family) {
    where.colorFamilies = { contains: family };
  }
  if (colorCount && colorCount > 0) {
    where.colorCount = colorCount;
  }

  const windowed =
    sort === "trending"
      ? daysAgo(7)
      : sort === "popular" && period !== "all"
        ? periodToSince(period)
        : null;

  if (windowed) {
    const groups = await prisma.like.groupBy({
      by: ["paletteId"],
      where: { createdAt: { gte: windowed } },
      _count: { _all: true },
    });
    const ids = groups
      .sort((a, b) => (b._count._all ?? 0) - (a._count._all ?? 0))
      .map((g) => g.paletteId);
    if (ids.length > 0) {
      where.id = { in: intersectIds(tagIds, ids) ?? [] };
      const [total, rows] = await Promise.all([
        prisma.palette.count({ where }),
        prisma.palette.findMany({
          where,
          include: PALETTE_INCLUDE,
          orderBy: [{ likesCount: "desc" }, { id: "desc" }],
          skip: (page - 1) * pageSize,
          take: pageSize,
        }),
      ]);
      return { palettes: rows.map(toPaletteDTO), total, page, pageSize };
    }
    if (sort === "trending") {
      return { palettes: [], total: 0, page, pageSize };
    }
  }

  let orderBy: Prisma.PaletteOrderByWithRelationInput[];
  if (sort === "new") {
    orderBy = [{ createdAt: "desc" }, { id: "desc" }];
  } else if (sort === "random") {
    orderBy = [{ id: "asc" }];
  } else {
    orderBy = [{ likesCount: "desc" }, { id: "desc" }];
  }

  if (tagIds) {
    where.id = { in: tagIds };
  }

  const total = await prisma.palette.count({ where });

  let skip = (page - 1) * pageSize;
  if (sort === "random") {
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const randomPage = Math.floor(Math.random() * pages);
    skip = randomPage * pageSize;
  }

  const rows = await prisma.palette.findMany({
    where,
    include: PALETTE_INCLUDE,
    orderBy,
    skip,
    take: pageSize,
  });

  return { palettes: rows.map(toPaletteDTO), total, page, pageSize };
  },
  ["palettes"],
  { revalidate: 300, tags: ["palettes"] },
);

export const getPaletteById = unstable_cache(
  async (id: number): Promise<PaletteDTO | null> => {
    const row = await prisma.palette.findUnique({
      where: { id },
      include: {
        creator: { select: { username: true } },
        tags: { select: { tag: { select: { slug: true, name: true } } } },
      },
    });

    return row && row.isPublished ? toPaletteDTO(row) : null;
  },
  ["palette-by-id"],
  { revalidate: 3600, tags: ["palettes"] },
);

export const getFeaturedPalettes = unstable_cache(
  async (limit = 6): Promise<PaletteDTO[]> => {
    const rows = await prisma.palette.findMany({
      where: { isPublished: true, isFeatured: true },
      include: PALETTE_INCLUDE,
      orderBy: { featuredAt: "desc" },
      take: limit,
    });

    return rows.map(toPaletteDTO);
  },
  ["featured-palettes"],
  { revalidate: 600, tags: ["palettes"] },
);

export async function getTags(): Promise<TagDTO[]> {
  const tags = await prisma.tag.findMany({
    where: { palettes: { some: { palette: { isPublished: true } } } },
    select: { id: true, name: true, slug: true },
    orderBy: { name: "asc" },
  });

  return tags.map((t) => ({ id: t.id, name: t.name, slug: t.slug, paletteCount: 0 }));
}

export const getTag = unstable_cache(
  async (slug: string): Promise<TagDTO | null> => {
    const tag = await prisma.tag.findUnique({
      where: { slug },
      include: { _count: { select: { palettes: true } } },
    });

    if (!tag || tag._count.palettes === 0) return null;
    return {
      id: tag.id,
      name: tag.name,
      slug: tag.slug,
      paletteCount: tag._count.palettes,
    };
  },
  ["tag"],
  { revalidate: 3600, tags: ["palettes"] },
);

export const getSimilarPalettes = unstable_cache(
  async (
    paletteId: number,
    tagSlugs: string[],
    colors: string[],
    limit = 8,
  ): Promise<PaletteDTO[]> => {
    const rows = await prisma.palette.findMany({
      where: {
        isPublished: true,
        id: { not: paletteId },
        tags: { some: { tag: { slug: { in: tagSlugs } } } },
      },
      include: {
        creator: { select: { username: true } },
        tags: { select: { tag: { select: { slug: true, name: true } } } },
      },
      take: 40,
    });

    const dtos = rows.map(toPaletteDTO);
    const normalized = colors.map((c) => normalizeHex(c) ?? c);

    dtos.sort((a, b) => {
      const overlapA = a.colors.filter((c) =>
        normalized.includes(normalizeHex(c) ?? c),
      ).length;
      const overlapB = b.colors.filter((c) =>
        normalized.includes(normalizeHex(c) ?? c),
      ).length;
      if (overlapB !== overlapA) return overlapB - overlapA;
      return b.likesCount - a.likesCount;
    });

    return dtos.slice(0, limit);
  },
  ["similar-palettes"],
  { revalidate: 3600, tags: ["palettes"] },
);

export const getHexPalettes = unstable_cache(
  async (hex: string): Promise<PaletteDTO[]> => {
    const normalized = normalizeHex(hex);
    if (!normalized) return [];

    const rows = await prisma.palette.findMany({
      where: { isPublished: true },
      include: {
        creator: { select: { username: true } },
        tags: { select: { tag: { select: { slug: true, name: true } } } },
      },
      take: 500,
    });

    const withHex = rows
      .map(toPaletteDTO)
      .filter((p) => p.colors.includes(normalized))
      .sort((a, b) => b.likesCount - a.likesCount);

    return withHex.slice(0, 48);
  },
  ["hex"],
  { revalidate: 3600, tags: ["palettes"] },
);

export const getTrendingColors = unstable_cache(
  async (): Promise<{ hex: string; count: number; likes: number }[]> => {
    const rows = await prisma.palette.findMany({
      where: { isPublished: true, likesCount: { gt: 0 } },
      select: { colors: true, likesCount: true },
      take: 500,
    });

    const tally = new Map<string, { count: number; likes: number }>();
    for (const r of rows) {
      const seen = new Set<string>();
      for (const hex of r.colors.split(",")) {
        const norm = normalizeHex(hex);
        if (!norm || seen.has(norm)) continue;
        seen.add(norm);
        const entry = tally.get(norm) ?? { count: 0, likes: 0 };
        entry.count += 1;
        entry.likes += r.likesCount;
        tally.set(norm, entry);
      }
    }

    return [...tally.entries()]
      .map(([hex, { count, likes }]) => ({ hex, count, likes }))
      .sort((a, b) => b.likes - a.likes)
      .slice(0, 24);
  },
  ["trending-colors"],
  { revalidate: 3600, tags: ["palettes"] },
);

export const searchPalettes = unstable_cache(
  async (q: string): Promise<PaletteDTO[]> => {
    const query = q.trim();
    if (!query) return [];

    const normalizedHex = normalizeHex(query);

    const rows = await prisma.palette.findMany({
      where: {
        isPublished: true,
        OR: [
          { name: { contains: query } },
          { tags: { some: { tag: { name: { contains: query } } } } },
          ...(normalizedHex
            ? [{ colors: { contains: normalizedHex } }]
            : []),
        ],
      },
      include: {
        creator: { select: { username: true } },
        tags: { select: { tag: { select: { slug: true, name: true } } } },
      },
      take: 48,
  });

  return rows
    .map(toPaletteDTO)
    .sort((a, b) => b.likesCount - a.likesCount);
  },
  ["search"],
  { revalidate: 60, tags: ["palettes"] },
);

export const getAllPaletteIds = unstable_cache(
  async (): Promise<number[]> => {
    const rows = await prisma.palette.findMany({
      where: { isPublished: true },
      select: { id: true },
      orderBy: { likesCount: "desc" },
    });

    return rows.map((r) => r.id);
  },
  ["all-palette-ids"],
  { revalidate: 3600, tags: ["palettes"] },
);

export const getRecentPalettes = unstable_cache(
  async (limit = 5000): Promise<{ id: number; slug: string; createdAt: Date }[]> => {
    const rows = await prisma.palette.findMany({
      where: { isPublished: true },
      select: { id: true, slug: true, createdAt: true },
      orderBy: { id: "desc" },
      take: limit,
    });

    return rows;
  },
  ["recent-palettes"],
  { revalidate: 3600, tags: ["palettes"] },
);

export const getTopPaletteIds = unstable_cache(
  async (limit = 200): Promise<{ id: number; slug: string }[]> => {
    const rows = await prisma.palette.findMany({
      where: { isPublished: true },
      select: { id: true, slug: true },
      orderBy: [{ likesCount: "desc" }, { id: "desc" }],
      take: limit,
    });

    return rows;
  },
  ["top-palette-ids"],
  { revalidate: 3600, tags: ["palettes"] },
);

export const getAllTagSlugs = unstable_cache(
  async (): Promise<string[]> => {
    const tags = await prisma.tag.findMany({
      where: { palettes: { some: { palette: { isPublished: true } } } },
      select: { slug: true },
    });

    return tags.map((t) => t.slug);
  },
  ["all-tag-slugs"],
  { revalidate: 3600, tags: ["palettes"] },
);

export const getCollectionBySlug = unstable_cache(
  async (username: string, slug: string): Promise<CollectionDTO | null> => {
    const collection = await prisma.collection.findFirst({
      where: { slug, isPublic: true, user: { username } },
      include: {
        user: { select: { username: true } },
        _count: { select: { palettes: true } },
        palettes: {
          include: { palette: { include: PALETTE_INCLUDE } },
          orderBy: { palette: { createdAt: "desc" } },
        },
      },
    });

    if (!collection) return null;

    const palettes = collection.palettes
      .map((cp) => cp.palette)
      .filter((p) => p.isPublished)
      .map(toPaletteDTO);

    return {
      id: collection.id,
      name: collection.name,
      slug: collection.slug,
      isPublic: collection.isPublic,
      createdAt: collection.createdAt,
      ownerUsername: collection.user.username,
      paletteCount: collection._count.palettes,
      palettes,
    };
  },
  ["collection"],
  { revalidate: 3600, tags: ["collections", "palettes"] },
);

export const getUserCollections = unstable_cache(
  async (username: string): Promise<CollectionDTO[]> => {
    const collections = await prisma.collection.findMany({
      where: { isPublic: true, user: { username } },
      include: {
        user: { select: { username: true } },
        _count: { select: { palettes: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return collections.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      isPublic: c.isPublic,
      createdAt: c.createdAt,
      ownerUsername: c.user.username,
      paletteCount: c._count.palettes,
      palettes: [],
    }));
  },
  ["user-collections"],
  { revalidate: 3600, tags: ["collections", "palettes"] },
);

export const getUserPublicProfile = unstable_cache(
  async (username: string): Promise<UserProfileDTO | null> => {
    const user = await prisma.user.findUnique({
      where: { username },
      include: {
        _count: { select: { palettes: true } },
        palettes: {
          where: { isPublished: true },
          include: PALETTE_INCLUDE,
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!user) return null;

    const collections = await getUserCollections(username);

    return {
      username: user.username,
      image: user.image,
      bio: user.bio,
      createdAt: user.createdAt,
      plan: user.plan,
      subscriptionStatus: user.subscriptionStatus,
      paletteCount: user._count.palettes,
      palettes: user.palettes.map(toPaletteDTO),
      collections,
    };
  },
  ["user-profile"],
  { revalidate: 3600, tags: ["palettes", "collections"] },
);

export const getAllPublicCollections = unstable_cache(
  async (): Promise<
    { ownerUsername: string; slug: string; updatedAt: Date }[]
  > => {
    const rows = await prisma.collection.findMany({
      where: { isPublic: true },
      select: { slug: true, createdAt: true, user: { select: { username: true } } },
      orderBy: { createdAt: "desc" },
      take: 5000,
    });

    return rows.map((c) => ({
      ownerUsername: c.user.username,
      slug: c.slug,
      updatedAt: c.createdAt,
    }));
  },
  ["all-public-collections"],
  { revalidate: 3600, tags: ["collections"] },
);

export const getAllUsernames = unstable_cache(
  async (): Promise<string[]> => {
    const rows = await prisma.user.findMany({
      where: { palettes: { some: { isPublished: true } } },
      select: { username: true },
      orderBy: { username: "asc" },
    });

    return rows.map((u) => u.username);
  },
  ["all-usernames"],
  { revalidate: 3600, tags: ["palettes"] },
);

export const getIndustryPalettes = unstable_cache(
  async (industry: string, limit = 12): Promise<PaletteDTO[]> => {
    const rule = industryRule(industry);
    if (!rule) return [];

    const take = Math.max(48, limit * 5);
    const orConditions: Prisma.PaletteWhereInput[] = [
      ...(rule.tags.length > 0
        ? [{ tags: { some: { tag: { slug: { in: rule.tags } } } } }]
        : []),
      ...rule.families.map((family) => ({ colorFamilies: { contains: family } })),
      ...rule.buckets.map((bucket) => ({ colorBuckets: { contains: bucket } })),
    ];

    const where: Prisma.PaletteWhereInput = {
      isPublished: true,
      colorCount: { gte: rule.minColorCount, lte: rule.maxColorCount },
      ...(orConditions.length > 0 ? { OR: orConditions } : {}),
    };

    const rows = await prisma.palette.findMany({
      where,
      include: PALETTE_INCLUDE,
      orderBy: [{ likesCount: "desc" }, { id: "desc" }],
      take,
    });

    if (rows.length === 0) return [];

    const tagSet = new Set(rule.tags);
    const familySet = new Set(rule.families);
    const bucketSet = new Set(rule.buckets);

    const scored = rows.map((row) => {
      const tags = row.tags.map((entry) => entry.tag.slug);
      const families = row.colorFamilies.split(",").map((item) => item.trim()).filter(Boolean);
      const buckets = row.colorBuckets.split(",").map((item) => item.trim()).filter(Boolean);
      const tagHits = tags.filter((tag) => tagSet.has(tag)).length;
      const familyHits = families.filter((family) => familySet.has(family)).length;
      const bucketHits = buckets.filter((bucket) => bucketSet.has(bucket)).length;
      const popularity = Math.min(10, row.likesCount / 350);
      const colors = row.colors.split(",").filter(Boolean);
      const quality = paletteQuality(colors);
      return {
        row,
        qualityScore: quality.score,
        score: tagHits * 12 + familyHits * 5 + bucketHits * 3 + popularity + quality.score / 20,
      };
    });

    const usable = scored.filter((item) => item.qualityScore >= 25);
    const ranked = (usable.length >= limit ? usable : scored).sort(
      (a, b) => b.score - a.score || b.qualityScore - a.qualityScore || b.row.likesCount - a.row.likesCount || b.row.id - a.row.id,
    );
    return ranked.slice(0, limit).map(({ row }) => toPaletteDTO(row));
  },
  ["industry-palettes"],
  { revalidate: 86400, tags: ["palettes"] },
);
