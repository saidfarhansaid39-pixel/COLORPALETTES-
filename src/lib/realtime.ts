import "server-only";
import { createRealtime, rawSql } from "@neon/realtime/server";

export type PaletteLikeRow = {
  id: number;
  likesCount: number;
};

let realtime: ReturnType<typeof createRealtime> | undefined;

function getRealtime() {
  const secret = process.env.NEON_REALTIME_SECRET;
  const databaseUrl = process.env.DATABASE_URL;
  if (!secret || !databaseUrl) {
    throw new Error(
      "Neon Realtime is not configured: NEON_REALTIME_SECRET / DATABASE_URL are missing.",
    );
  }

  realtime ??= createRealtime({
    secret,
    db: new URL(databaseUrl).pathname.slice(1),
    debugMode: process.env.NODE_ENV === "development",
  });
  return realtime;
}

/**
 * A sealed, read-only live query for one palette's public like count.
 * The SQL and parameters stay on the server; the browser only receives the seal.
 */
export function sealPaletteLikes(paletteId: number) {
  return getRealtime().seal({
    query: rawSql<PaletteLikeRow>(
      `SELECT "id", "likesCount" FROM "Palette" WHERE "id" = $1`,
      [paletteId],
    ),
  });
}
