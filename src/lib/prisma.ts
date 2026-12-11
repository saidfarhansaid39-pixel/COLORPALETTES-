import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  const client = new PrismaClient();

  if (process.env.DATABASE_URL?.startsWith("file:")) {
    Promise.allSettled([
      client.$executeRawUnsafe("PRAGMA journal_mode = WAL"),
      client.$executeRawUnsafe("PRAGMA busy_timeout = 30000"),
    ]);
  }

  return client;
}

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;