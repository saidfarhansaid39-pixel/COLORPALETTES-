const { PrismaClient } = require("@prisma/client");
const p = new PrismaClient();

async function main() {
  const counts = await p.palette.groupBy({
    by: ["colorCount"],
    _count: true,
    orderBy: { colorCount: "asc" },
  });
  console.log("=== By number of colors ===");
  for (const c of counts) {
    console.log(`${c.colorCount} colors: ${c._count.toLocaleString()}`);
  }

  console.log("\n=== By color name (top 20) ===");
  const colorPalettes = await p.colorName.findMany({
    include: { _count: { select: { palettes: true } } },
    orderBy: { palettes: { _count: "desc" } },
    take: 20,
  });
  for (const c of colorPalettes) {
    console.log(`${c.name} (#${c.hex}): ${c._count.palettes.toLocaleString()}`);
  }

  await p.$disconnect();
}

main();
