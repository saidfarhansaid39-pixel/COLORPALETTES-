import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type SeedPalette = {
  name: string;
  slug: string;
  colors: string[];
  tags: string[];
  likesCount: number;
  viewsCount: number;
  daysAgo: number;
};

const PALETTES: SeedPalette[] = [
  { name: "Sunset Vibes", slug: "sunset-vibes", colors: ["FF6B6B", "FFD93D", "6BCB77", "4D96FF"], tags: ["sunset", "warm", "summer"], likesCount: 4820, viewsCount: 120000, daysAgo: 3 },
  { name: "Pastel Dreams", slug: "pastel-dreams", colors: ["FFD3B6", "FFAEC9", "B5EAD7", "C7CEEA"], tags: ["pastel", "light", "dreamy"], likesCount: 3900, viewsCount: 98000, daysAgo: 5 },
  { name: "Midnight Ocean", slug: "midnight-ocean", colors: ["0B132B", "1C2541", "3A506B", "5BC0BE"], tags: ["dark", "ocean", "blue"], likesCount: 3540, viewsCount: 87000, daysAgo: 8 },
  { name: "Retro Candy", slug: "retro-candy", colors: ["F4A261", "E76F51", "2A9D8F", "E9C46A"], tags: ["retro", "vintage", "warm"], likesCount: 2980, viewsCount: 74000, daysAgo: 12 },
  { name: "Fresh Forest", slug: "fresh-forest", colors: ["2D6A4F", "40916C", "52B788", "74C69D"], tags: ["nature", "forest", "green"], likesCount: 2650, viewsCount: 65000, daysAgo: 15 },
  { name: "Cotton Candy", slug: "cotton-candy", colors: ["FDE2E4", "FAD2E1", "C5DEDD", "FCF6BD"], tags: ["pastel", "pink", "light"], likesCount: 2410, viewsCount: 59000, daysAgo: 18 },
  { name: "Deep Space", slug: "deep-space", colors: ["0F0F23", "2D2A6E", "7C3AED", "E0AAFF"], tags: ["space", "dark", "purple"], likesCount: 2230, viewsCount: 54000, daysAgo: 21 },
  { name: "Tropical Lagoon", slug: "tropical-lagoon", colors: ["00B4D8", "48CAE4", "90E0EF", "CAF0F8"], tags: ["ocean", "summer", "blue"], likesCount: 1980, viewsCount: 47000, daysAgo: 24 },
  { name: "Autumn Harvest", slug: "autumn-harvest", colors: ["BC6C25", "DDA15E", "FEFAE0", "606C38"], tags: ["nature", "warm", "earth"], likesCount: 1870, viewsCount: 45000, daysAgo: 27 },
  { name: "Berry Smoothie", slug: "berry-smoothie", colors: ["5A189A", "7B2CBF", "9D4EDD", "E0AAFF"], tags: ["purple", "dark", "food"], likesCount: 1720, viewsCount: 41000, daysAgo: 30 },
  { name: "Golden Hour", slug: "golden-hour", colors: ["FFC300", "FF5733", "900C3F", "581845"], tags: ["sunset", "warm", "summer"], likesCount: 1650, viewsCount: 39000, daysAgo: 33 },
  { name: "Icy Mint", slug: "icy-mint", colors: ["E0F7FA", "B2EBF2", "80DEEA", "4DD0E1"], tags: ["cold", "pastel", "ocean"], likesCount: 1540, viewsCount: 37000, daysAgo: 36 },
  { name: "Cyberpunk Nights", slug: "cyberpunk-nights", colors: ["0FF0FF", "FF00E5", "7A00FF", "12003B"], tags: ["neon", "dark", "space"], likesCount: 1480, viewsCount: 35000, daysAgo: 39 },
  { name: "Earthy Terracotta", slug: "earthy-terracotta", colors: ["E07A5F", "3D405B", "81B29A", "F2CC8F"], tags: ["earth", "warm", "minimal"], likesCount: 1390, viewsCount: 33000, daysAgo: 42 },
  { name: "Dreamy Lavender", slug: "dreamy-lavender", colors: ["EDE7F6", "D1C4E9", "B39DDB", "9575CD"], tags: ["pastel", "purple", "dreamy"], likesCount: 1280, viewsCount: 30000, daysAgo: 45 },
  { name: "Arctic Frost", slug: "arctic-frost", colors: ["DCEEFB", "B0C4DE", "7A9DBF", "4A6FA5"], tags: ["cold", "winter", "blue"], likesCount: 1210, viewsCount: 28000, daysAgo: 48 },
  { name: "Sunny Meadow", slug: "sunny-meadow", colors: ["FDFF00", "C8FF00", "76BA1B", "1E5631"], tags: ["summer", "green", "yellow"], likesCount: 1150, viewsCount: 26000, daysAgo: 51 },
  { name: "Rose Garden", slug: "rose-garden", colors: ["FFC1CC", "FF8FA3", "FF5D8F", "D90368"], tags: ["pink", "summer", "warm"], likesCount: 1090, viewsCount: 25000, daysAgo: 54 },
  { name: "Cobalt Waves", slug: "cobalt-waves", colors: ["003049", "005F73", "0A9396", "94D2BD"], tags: ["ocean", "blue", "cold"], likesCount: 1020, viewsCount: 23000, daysAgo: 57 },
  { name: "Peach Fuzz", slug: "peach-fuzz", colors: ["FFC8B4", "FFB3A1", "FFA07A", "E29578"], tags: ["pastel", "warm", "skin"], likesCount: 980, viewsCount: 22000, daysAgo: 60 },
  { name: "Forest Floor", slug: "forest-floor", colors: ["1B4332", "2D6A4F", "95D5B2", "B7E4C7"], tags: ["forest", "green", "dark"], likesCount: 940, viewsCount: 21000, daysAgo: 63 },
  { name: "Chill Grays", slug: "chill-grays", colors: ["E5E7EB", "9CA3AF", "4B5563", "111827"], tags: ["minimal", "light", "corporate"], likesCount: 910, viewsCount: 20000, daysAgo: 66 },
  { name: "Coral Reef", slug: "coral-reef", colors: ["FF7B54", "FFB26B", "FFD56F", "939B62"], tags: ["summer", "warm", "earth"], likesCount: 870, viewsCount: 19000, daysAgo: 69 },
  { name: "Noir Noir", slug: "noir-noir", colors: ["0D0D0D", "262626", "595959", "BFBFBF"], tags: ["dark", "minimal", "corporate"], likesCount: 840, viewsCount: 18000, daysAgo: 72 },
  { name: "Blush & Beige", slug: "blush-and-beige", colors: ["FFF0EC", "FADCD9", "F8AFA6", "C9A227"], tags: ["minimal", "pastel", "earth"], likesCount: 810, viewsCount: 17000, daysAgo: 75 },
  { name: "Solar Storm", slug: "solar-storm", colors: ["F9C74F", "F8961E", "F3722C", "9B2226"], tags: ["sunset", "warm", "food"], likesCount: 780, viewsCount: 16000, daysAgo: 78 },
  { name: "Lagoon Teal", slug: "lagoon-teal", colors: ["006D77", "83C5BE", "EDF6F9", "FFDDD2"], tags: ["ocean", "cold", "light"], likesCount: 750, viewsCount: 15000, daysAgo: 81 },
  { name: "Grape Soda", slug: "grape-soda", colors: ["4A00E0", "8E2DE2", "D15BEE", "F5D6FF"], tags: ["neon", "purple", "dark"], likesCount: 720, viewsCount: 14000, daysAgo: 84 },
  { name: "Cinnamon Spice", slug: "cinnamon-spice", colors: ["A0522D", "D2691E", "F4A460", "FFF8DC"], tags: ["food", "warm", "christmas"], likesCount: 690, viewsCount: 13000, daysAgo: 87 },
  { name: "Minimal Sage", slug: "minimal-sage", colors: ["F4F1DE", "E0E1BD", "9BB0A2", "545F62"], tags: ["minimal", "green", "light"], likesCount: 660, viewsCount: 12000, daysAgo: 90 },
  { name: "Electric Blue", slug: "electric-blue", colors: ["0000FF", "3B82F6", "93C5FD", "DBEAFE"], tags: ["neon", "blue", "corporate"], likesCount: 630, viewsCount: 11000, daysAgo: 93 },
  { name: "Warm Oat", slug: "warm-oat", colors: ["E9D8A6", "E2C275", "C9A227", "8E6B23"], tags: ["earth", "warm", "minimal"], likesCount: 600, viewsCount: 10000, daysAgo: 96 },
  { name: "Galaxy Burst", slug: "galaxy-burst", colors: ["310D20", "46116B", "8C1FAF", "E250FF"], tags: ["space", "neon", "purple"], likesCount: 580, viewsCount: 9800, daysAgo: 99 },
  { name: "Nordic Pine", slug: "nordic-pine", colors: ["DCE5D0", "B5C99A", "93A267", "5E7240"], tags: ["nature", "green", "winter"], likesCount: 550, viewsCount: 9200, daysAgo: 102 },
  { name: "Sunny Citrus", slug: "sunny-citrus", colors: ["FFF3B0", "F9A03F", "E09F3E", "9C6644"], tags: ["summer", "food", "yellow"], likesCount: 530, viewsCount: 8900, daysAgo: 105 },
  { name: "Deep Wine", slug: "deep-wine", colors: ["590D22", "800F2F", "A4133C", "C9184A"], tags: ["dark", "warm", "winter"], likesCount: 500, viewsCount: 8500, daysAgo: 108 },
  { name: "Cloud Nine", slug: "cloud-nine", colors: ["F8F9FA", "DEE2E6", "ADB5BD", "6C757D"], tags: ["light", "minimal", "corporate"], likesCount: 480, viewsCount: 8000, daysAgo: 111 },
  { name: "Emerald City", slug: "emerald-city", colors: ["004B23", "007200", "38B000", "CCFF33"], tags: ["green", "neon", "dark"], likesCount: 460, viewsCount: 7600, daysAgo: 114 },
  { name: "Sand Dune", slug: "sand-dune", colors: ["E6CCB2", "DDB892", "B08968", "7F5539"], tags: ["earth", "warm", "nature"], likesCount: 440, viewsCount: 7200, daysAgo: 117 },
  { name: "Royal Velvet", slug: "royal-velvet", colors: ["3C096C", "5A189A", "9D4EDD", "FF9E00"], tags: ["purple", "dark", "corporate"], likesCount: 420, viewsCount: 6800, daysAgo: 120 },
  { name: "Festive Lights", slug: "festive-lights", colors: ["D00000", "FFBA08", "3F88C5", "136F63"], tags: ["christmas", "warm", "cold"], likesCount: 400, viewsCount: 6400, daysAgo: 123 },
  { name: "Berry Crush", slug: "berry-crush", colors: ["D62828", "F77F00", "FCBF49", "003049"], tags: ["food", "warm", "retro"], likesCount: 380, viewsCount: 6000, daysAgo: 126 },
  { name: "Deep Amethyst", slug: "deep-amethyst", colors: ["2D1B69", "4C2A85", "7E60BF", "B8A7E4"], tags: ["purple", "dreamy", "dark"], likesCount: 360, viewsCount: 5600, daysAgo: 129 },
  { name: "Ocean Mist", slug: "ocean-mist", colors: ["CAF0F8", "ADE8F4", "48CAE4", "0096C7"], tags: ["ocean", "pastel", "summer"], likesCount: 340, viewsCount: 5200, daysAgo: 132 },
  { name: "Ruby Slippers", slug: "ruby-slippers", colors: ["780000", "C1121F", "DF2935", "FFB703"], tags: ["red", "warm", "christmas"], likesCount: 320, viewsCount: 4800, daysAgo: 135 },
  { name: "Sunflower Field", slug: "sunflower-field", colors: ["F5B700", "F5D400", "F9E784", "E5E9F0"], tags: ["yellow", "summer", "light"], likesCount: 300, viewsCount: 4400, daysAgo: 138 },
  { name: "Mystic Dusk", slug: "mystic-dusk", colors: ["2B2D42", "3A0CA3", "7209B7", "F72585"], tags: ["space", "sunset", "neon"], likesCount: 280, viewsCount: 4000, daysAgo: 141 },
  { name: "Heather Fields", slug: "heather-fields", colors: ["D8B4E2", "C8A2C8", "B4A7D6", "9B8EC9"], tags: ["pastel", "purple", "nature"], likesCount: 260, viewsCount: 3600, daysAgo: 144 },
  { name: "Lemon Sorbet", slug: "lemon-sorbet", colors: ["FFF9C4", "FFF176", "FFD54F", "FFB300"], tags: ["food", "summer", "yellow"], likesCount: 240, viewsCount: 3200, daysAgo: 147 },
  { name: "Slate Grey", slug: "slate-grey", colors: ["64748B", "475569", "334155", "1E293B"], tags: ["corporate", "dark", "minimal"], likesCount: 220, viewsCount: 2800, daysAgo: 150 },
];

async function main() {
  await prisma.paletteTag.deleteMany();
  await prisma.like.deleteMany();
  await prisma.collectionPalette.deleteMany();
  await prisma.collection.deleteMany();
  await prisma.palette.deleteMany();
  await prisma.tag.deleteMany();

  const tagMap = new Map<string, number>();
  for (const p of PALETTES) {
    for (const t of p.tags) {
      if (!tagMap.has(t)) {
        const tag = await prisma.tag.create({
          data: { name: t, slug: t },
        });
        tagMap.set(t, tag.id);
      }
    }
  }

  const now = Date.now();
  const created: { id: number; likesCount: number }[] = [];
  for (let i = 0; i < PALETTES.length; i++) {
    const p = PALETTES[i];
    const createdAt = new Date(now - p.daysAgo * 24 * 60 * 60 * 1000);
    const palette = await prisma.palette.create({
      data: {
        name: p.name,
        slug: p.slug,
        colors: p.colors.join(","),
        colorCount: p.colors.length,
        likesCount: p.likesCount,
        viewsCount: p.viewsCount,
        createdAt,
        isFeatured: i < 5,
        featuredAt: i < 5 ? new Date(now - i * 24 * 60 * 60 * 1000) : null,
        tags: {
          create: p.tags.map((t) => ({ tag: { connect: { id: tagMap.get(t)! } } })),
        },
      },
    });
    created.push({ id: palette.id, likesCount: p.likesCount });
    console.log(`seeded palette #${palette.id}: ${palette.name}`);
  }

  for (const { id, likesCount } of created) {
    const count = Math.max(1, Math.min(600, Math.round(likesCount / 8)));
    for (let j = 0; j < count; j++) {
      const age = j % 30;
      await prisma.like.create({
        data: {
          paletteId: id,
          sessionId: `seed-${id}-${j}`,
          createdAt: new Date(now - age * 24 * 60 * 60 * 1000 - j * 1000),
        },
      });
    }
  }

  const tagCount = await prisma.tag.count();
  console.log(`Seeded ${PALETTES.length} palettes, ${created.length} featured and ${tagCount} tags.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
