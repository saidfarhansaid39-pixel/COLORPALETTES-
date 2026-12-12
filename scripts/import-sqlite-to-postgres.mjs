/**
 * One-time import: SQLite (Prisma) -> Neon Postgres.
 *
 * Usage:
 *   node --env-file=.env scripts/import-sqlite-to-postgres.mjs
 *
 * Reads DATABASE_URL_UNPOOLED (direct connection) and SQLITE_PATH (default
 * prisma/dev.db). Uses COPY for speed and preserves explicit ids, then
 * advances the serial sequences.
 */
import { DatabaseSync } from "node:sqlite";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import pg from "pg";
import { from as copyFrom } from "pg-copy-streams";

const sqlitePath = process.env.SQLITE_PATH || "prisma/dev.db";
const connectionString = process.env.DATABASE_URL_UNPOOLED;
if (!connectionString) {
  console.error("DATABASE_URL_UNPOOLED is required (direct Neon connection).");
  process.exit(1);
}

const q = (name) => `"${name.replaceAll('"', '""')}"`;

const tables = [
  {
    name: "User",
    columns: [
      "id", "username", "email", "passwordHash", "googleId", "image", "bio",
      "createdAt", "plan", "billingCustomerId", "billingSubscriptionId",
      "subscriptionStatus", "billingInterval", "currentPeriodEnd", "cancelAtPeriodEnd",
    ],
    dates: ["createdAt", "currentPeriodEnd"],
    booleans: ["cancelAtPeriodEnd"],
    serial: true,
  },
  {
    name: "Tag",
    columns: ["id", "name", "slug"],
    dates: [],
    booleans: [],
    serial: true,
  },
  {
    name: "Palette",
    columns: [
      "id", "slug", "name", "colors", "colorCount", "colorBuckets",
      "colorFamilies", "createdById", "likesCount", "viewsCount",
      "isPublished", "isFeatured", "featuredAt", "createdAt",
    ],
    dates: ["featuredAt", "createdAt"],
    booleans: ["isPublished", "isFeatured"],
    serial: true,
  },
  {
    name: "Collection",
    columns: ["id", "userId", "name", "slug", "isPublic", "createdAt"],
    dates: ["createdAt"],
    booleans: ["isPublic"],
    serial: true,
  },
  {
    name: "Like",
    columns: ["id", "paletteId", "userId", "sessionId", "createdAt"],
    dates: ["createdAt"],
    booleans: [],
    serial: true,
  },
  {
    name: "PaletteTag",
    columns: ["paletteId", "tagId"],
    dates: [],
    booleans: [],
    serial: false,
  },
  {
    name: "CollectionPalette",
    columns: ["collectionId", "paletteId"],
    dates: [],
    booleans: [],
    serial: false,
  },
];

function toIso(value) {
  if (value === null || value === undefined) return null;
  if (typeof value === "number") return new Date(value).toISOString();
  if (typeof value === "bigint") return new Date(Number(value)).toISOString();
  const asNumber = Number(value);
  if (!Number.isNaN(asNumber) && /^\d+$/.test(String(value))) {
    return new Date(asNumber).toISOString();
  }
  return String(value);
}

function csvValue(value) {
  if (value === null || value === undefined) return "\\N";
  return `"${String(value).replaceAll('"', '""')}"`;
}

function rowToCsv(row, spec) {
  const parts = spec.columns.map((column) => {
    let value = row[column];
    if (spec.dates.includes(column)) value = toIso(value);
    if (spec.booleans.includes(column) && value !== null && value !== undefined) {
      value = value === 1 || value === true || value === "1" || value === "true";
    }
    return csvValue(value);
  });
  return parts.join(",") + "\n";
}

const db = new DatabaseSync(sqlitePath, { readOnly: true });
const client = new pg.Client({ connectionString });

console.log(`SQLite: ${sqlitePath}`);
console.log(`Postgres: ${new URL(connectionString).host}`);
console.log("");

await client.connect();

for (const spec of tables) {
  const { n } = db.prepare(`SELECT COUNT(*) AS n FROM ${q(spec.name)}`).get();
  if (n === 0) {
    console.log(`${spec.name}: 0 rows (skipped)`);
    continue;
  }

  const started = Date.now();
  const select = db.prepare(
    `SELECT ${spec.columns.map(q).join(", ")} FROM ${q(spec.name)}`
  );

  const rows = Readable.from(
    (async function* () {
      for (const row of select.iterate()) {
        yield rowToCsv(row, spec);
      }
    })()
  );

  const copy = client.query(
    copyFrom(
      `COPY ${q(spec.name)} (${spec.columns.map(q).join(", ")}) ` +
        `FROM STDIN WITH (FORMAT csv, NULL '\\N')`
    )
  );

  await pipeline(rows, copy);
  const elapsed = ((Date.now() - started) / 1000).toFixed(1);
  console.log(`${spec.name}: ${n.toLocaleString()} rows in ${elapsed}s`);
}

for (const spec of tables) {
  if (!spec.serial) continue;
  const table = q(spec.name);
  const seq = await client.query(
    `SELECT pg_get_serial_sequence($1, 'id') AS seq`,
    [table]
  );
  const seqName = seq.rows[0]?.seq;
  if (!seqName) continue;
  await client.query(
    `SELECT setval($1, COALESCE((SELECT MAX("id") FROM ${table}), 0) + 1, false)`,
    [seqName]
  );
}

await client.query("ANALYZE");
console.log("\nSequences advanced and ANALYZE complete.");

const counts = await client.query(`
  SELECT 'Palette' AS table, COUNT(*)::int AS rows FROM "Palette"
  UNION ALL SELECT 'Tag', COUNT(*)::int FROM "Tag"
  UNION ALL SELECT 'PaletteTag', COUNT(*)::int FROM "PaletteTag"
  UNION ALL SELECT 'Like', COUNT(*)::int FROM "Like"
  UNION ALL SELECT 'User', COUNT(*)::int FROM "User"
  UNION ALL SELECT 'Collection', COUNT(*)::int FROM "Collection"
`);
for (const row of counts.rows) {
  console.log(`${row.table}: ${row.rows.toLocaleString()}`);
}

await client.end();
db.close();
