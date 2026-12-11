import { PrismaClient } from "@prisma/client";
import {
  classifyColor,
  familyOf,
  harmonize,
  hslToHex,
  hexToHsl,
} from "@/lib/color";
import type { HarmonyType } from "@/lib/color";

const prisma = new PrismaClient();

const TARGET_COUNTS = [1, 2, 3, 8, 9, 10];
const PER_COUNT = 5000;
const BATCH = 500;

const ADJ = [
  "Honey", "Cobalt", "Velvet", "Golden", "Ivory", "Indigo", "Mossy", "Sunny",
  "Amber", "Slate", "Coral", "Misty", "Royal", "Plum", "Oceanic", "Soft",
  "Bold", "Dusty", "Bright", "Deep", "Vivid", "Pale", "Warm", "Cool",
  "Electric", "Faded", "Fresh", "Muted", "Pastel", "Neon", "Sage", "Sandy",
  "Midnight", "Lavender", "Crimson", "Tidal", "Frost", "Ember", "Willow",
  "Azure", "Lilac", "Peach", "Granite", "Cream", "Olive", "Cherry", "Glacier",
];
const NOUN = [
  "Horizon", "Petal", "Echo", "Wave", "Dune", "Meadow", "Harbor", "Garden",
  "Breeze", "Storm", "Canyon", "Ridge", "Lagoon", "Forest", "Tundra", "Prairie",
  "Glacier", "Bloom", "Mirage", "Vista", "Sketch", "Tide", "Summit", "Oasis",
  "Pulse", "Drift", "Ripple", "Shadow", "Beacon", "Mosaic", "Vine", "Ember",
  "Cove", "Orbit", "Haven", "Nectar", "Lantern", "Pebble", "Quartz", "Saffron",
];
const SUFFIX = ["Palette", "Scheme", "Dream", "Vibes", "Set", "Tones"];

function pick<T>(rnd: () => number, arr: T[]): T {
  return arr[Math.floor(rnd() * arr.length)];
}

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function generateColors(count: number, rnd: () => number): string[] {
  const modes: HarmonyType[] = [
    "complementary", "analogous", "triadic", "tetradic", "split-complementary", "monochromatic",
  ];
  const baseHue = rnd() * 360;
  const baseSat = 40 + rnd() * 50;
  const baseLight = 35 + rnd() * 35;
  const base = hslToHex(baseHue, baseSat, baseLight);

  if (count === 1) {
    const jittered = hexToHsl(base)!;
    return [hslToHex(jittered.h, Math.min(100, jittered.s + (rnd() * 20 - 10)), Math.min(100, jittered.l + (rnd() * 10 - 5)))];
  }

  const mode = pick(rnd, modes);
  const core = harmonize(base, mode, Math.min(count, 5));

  const out = [...core];
  while (out.length < count) {
    const ref = hexToHsl(out[out.length - 5] ?? base)!;
    out.push(
      hslToHex(
        (ref.h + (rnd() * 40 - 20) + 360) % 360,
        Math.max(10, Math.min(100, ref.s + (rnd() * 25 - 12))),
        Math.max(10, Math.min(95, ref.l + (rnd() * 25 - 12))),
      ),
    );
  }
  return out.slice(0, count);
}

async function flushBatch(
  palettes: {
    name: string;
    slug: string;
    colors: string;
    colorCount: number;
    colorBuckets: string;
    colorFamilies: string;
    likesCount: number;
    viewsCount: number;
    createdAt: Date;
  }[],
  count: number,
  tagIds: number[],
) {
  const maxId = await prisma.palette.aggregate({ _max: { id: true } });
  const created = await prisma.palette.createMany({ data: palettes });
  if (created.count !== palettes.length) throw new Error("createMany count mismatch");
  let startId = (maxId._max.id ?? 0) + 1;
  const rels: { paletteId: number; tagId: number }[] = [];
  for (let k = 0; k < palettes.length; k++) {
    const nTags = count === 1 ? 1 : Math.min(3, 1 + Math.floor(Math.random() * 3));
    const chosen = new Set<number>();
    while (chosen.size < nTags && chosen.size < tagIds.length) {
      chosen.add(pick(Math.random, tagIds));
    }
    for (const tagId of chosen) {
      rels.push({ paletteId: startId, tagId });
    }
    startId++;
  }
  if (rels.length > 0) {
    await prisma.paletteTag.createMany({ data: rels });
  }
}

async function main() {
  const tags = await prisma.tag.findMany({ select: { id: true, name: true } });
  const tagIds = tags.map((t) => t.id);

  const now = Date.now();
  const used = new Set<string>();

  let total = 0;
  for (const count of TARGET_COUNTS) {
    let palettes: {
      name: string;
      slug: string;
      colors: string;
      colorCount: number;
      colorBuckets: string;
      colorFamilies: string;
      likesCount: number;
      viewsCount: number;
      createdAt: Date;
    }[] = [];

    for (let i = 0; i < PER_COUNT; i++) {
      const rnd = Math.random;
      const colors = generateColors(count, rnd);
      const name = `${pick(rnd, ADJ)} ${pick(rnd, NOUN)} ${pick(rnd, SUFFIX)}`;
      let slug = slugify(name);
      let n = 2;
      while (used.has(slug)) slug = `${slugify(name)}-${n++}`;
      used.add(slug);

      palettes.push({
        name,
        slug,
        colors: colors.join(","),
        colorCount: colors.length,
        colorBuckets: colors.map(classifyColor).join(","),
        colorFamilies: colors.map(familyOf).join(","),
        likesCount: Math.round(rnd() * 300),
        viewsCount: Math.round(300 + rnd() * 8000),
        createdAt: new Date(now - Math.round(rnd() * 200) * 86400000),
      });

      if (palettes.length >= BATCH) {
        await flushBatch(palettes, count, tagIds);
        palettes = [];
        console.log(`  ${count} colors: ${i + 1}/${PER_COUNT}`);
      }
    }

    if (palettes.length > 0) {
      await flushBatch(palettes, count, tagIds);
    }

    total += PER_COUNT;
    console.log(`DONE ${count} colors: ${PER_COUNT} palettes created`);
  }

  console.log(`\nTotal new palettes: ${total}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
