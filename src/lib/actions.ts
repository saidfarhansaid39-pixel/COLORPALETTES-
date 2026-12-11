"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  createSession,
  deleteSession,
  getSession,
  getVisitorId,
} from "@/lib/session";
import { hashPassword, verifyPassword } from "@/lib/auth";
import { normalizeHex, slugify } from "@/lib/color";

export type ActionState = { error?: string; message?: string } | undefined;

const registerSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(24, "Username must be at most 24 characters")
    .regex(/^[a-zA-Z0-9_]+$/, "Usernames can only contain letters, numbers and underscores"),
  email: z.email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password is too long"),
});

function safeNextPath(value: FormDataEntryValue | null): string | null {
  if (typeof value !== "string") return null;
  if (!value.startsWith("/") || value.startsWith("//")) return null;
  return value;
}

export async function register(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = registerSchema.safeParse({
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Invalid registration details",
    };
  }

  const { username, email, password } = parsed.data;
  const existing = await prisma.user.findFirst({
    where: { OR: [{ username }, { email }] },
    select: { username: true, email: true },
  });

  if (existing) {
    return {
      error:
        existing.email === email
          ? "An account with this email already exists"
          : "This username is already taken",
    };
  }

  const user = await prisma.user.create({
    data: {
      username,
      email,
      passwordHash: await hashPassword(password),
    },
  });

  await createSession(user.id);
  redirect(safeNextPath(formData.get("next")) ?? "/profile");
}

const loginSchema = z.object({
  email: z.email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export async function login(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid login details" };
  }

  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !user.passwordHash) {
    return { error: "Invalid email or password" };
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    return { error: "Invalid email or password" };
  }

  await createSession(user.id);
  redirect(safeNextPath(formData.get("next")) ?? "/profile");
}

export async function logout() {
  await deleteSession();
  redirect("/");
}

export async function toggleLike(paletteId: number): Promise<{
  liked: boolean;
  count: number;
}> {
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
      return { liked: false, count: Math.max(0, updated.likesCount) };
    }

    await prisma.like.create({
      data: { paletteId, userId: session.userId },
    });
    const updated = await prisma.palette.update({
      where: { id: paletteId },
      data: { likesCount: { increment: 1 } },
      select: { likesCount: true },
    });
    return { liked: true, count: updated.likesCount };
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
    return { liked: false, count: Math.max(0, updated.likesCount) };
  }

  await prisma.like.create({ data: { paletteId, sessionId: visitorId } });
  const updated = await prisma.palette.update({
    where: { id: paletteId },
    data: { likesCount: { increment: 1 } },
    select: { likesCount: true },
  });
  return { liked: true, count: updated.likesCount };
}

const createPaletteSchema = z.object({
  name: z
    .string()
    .min(2, "Give your palette a name of at least 2 characters")
    .max(60, "Palette name is too long"),
  colors: z
    .string()
    .min(1, "Add at least one color")
    .refine(
      (v) => v.split(",").every((c) => normalizeHex(c)),
      "One or more colors are invalid",
    ),
  tags: z.string().max(120, "Too many tags"),
});

export async function createPalette(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await getSession();
  if (!session) {
    return { error: "You must be logged in to publish a palette" };
  }

  const parsed = createPaletteSchema.safeParse({
    name: formData.get("name"),
    colors: formData.get("colors"),
    tags: formData.get("tags"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Invalid palette details" };
  }

  const { name, colors, tags } = parsed.data;
  const normalizedColors = colors.split(",").map((c) => normalizeHex(c)!);

  const slug = slugify(name);
  const tagNames = tags
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 6);

  const palette = await prisma.palette.create({
    data: {
      name,
      slug,
      colors: normalizedColors.join(","),
      colorCount: normalizedColors.length,
      createdById: session.userId,
      tags: {
        create: tagNames.map((name) => ({
          tag: { connectOrCreate: { where: { slug: slugify(name) }, create: { name, slug: slugify(name) } } },
        })),
      },
    },
  });

  updateTag("palettes");
  redirect(`/palette/${palette.id}-${palette.slug}`);
}

export async function incrementViews(paletteId: number) {
  await prisma.palette.update({
    where: { id: paletteId },
    data: { viewsCount: { increment: 1 } },
  });
}

export async function listMyCollections(
  paletteId: number,
): Promise<{ id: number; name: string; slug: string; paletteCount: number; saved: boolean }[] | null> {
  const session = await getSession();
  if (!session) return null;

  const collections = await prisma.collection.findMany({
    where: { userId: session.userId },
    include: {
      _count: { select: { palettes: true } },
      palettes: { where: { paletteId }, select: { paletteId: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return collections.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    paletteCount: c._count.palettes,
    saved: c.palettes.length > 0,
  }));
}

export async function createCollection(
  name: string,
  isPublic = true,
): Promise<{ id: number; name: string; slug: string } | { error: string }> {
  const session = await getSession();
  if (!session) return { error: "You must be logged in" };

  const trimmed = name.trim().slice(0, 40);
  if (!trimmed) return { error: "Give your collection a name" };

  const slug = slugify(trimmed);
  const existing = await prisma.collection.findUnique({
    where: { userId_slug: { userId: session.userId, slug } },
  });
  if (existing) return { error: "You already have a collection with this name" };

  const collection = await prisma.collection.create({
    data: { userId: session.userId, name: trimmed, slug, isPublic },
  });
  updateTag("collections");
  return { id: collection.id, name: collection.name, slug: collection.slug };
}

export async function toggleCollectionPalette(
  collectionId: number,
  paletteId: number,
): Promise<{ saved: boolean } | { error: string }> {
  const session = await getSession();
  if (!session) return { error: "You must be logged in" };

  const existing = await prisma.collectionPalette.findUnique({
    where: { collectionId_paletteId: { collectionId, paletteId } },
  });

  if (existing) {
    await prisma.collectionPalette.delete({
      where: { collectionId_paletteId: { collectionId, paletteId } },
    });
    updateTag("collections");
    return { saved: false };
  }

  await prisma.collectionPalette.create({ data: { collectionId, paletteId } });
  updateTag("collections");
  return { saved: true };
}

export async function toggleCollectionVisibility(
  collectionId: number,
  isPublic: boolean,
): Promise<{ isPublic: boolean } | { error: string }> {
  const session = await getSession();
  if (!session) return { error: "You must be logged in" };

  const collection = await prisma.collection.findFirst({
    where: { id: collectionId, userId: session.userId },
    select: { id: true },
  });
  if (!collection) return { error: "Collection not found" };

  await prisma.collection.update({
    where: { id: collectionId },
    data: { isPublic },
  });
  updateTag("collections");
  return { isPublic };
}
