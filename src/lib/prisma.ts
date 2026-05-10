import { PrismaClient } from "@prisma/client";

declare global {
  var __yytPrisma: PrismaClient | undefined;
}

export function hasDatabaseUrl() {
  return Boolean(process.env.DATABASE_URL);
}

export function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (!global.__yytPrisma) {
    global.__yytPrisma = new PrismaClient();
  }

  return global.__yytPrisma;
}
