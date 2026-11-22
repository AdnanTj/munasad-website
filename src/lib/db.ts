import "server-only";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/generated/prisma/client";

/** Turns DATABASE_URL (mysql://user:pass@host:3306/db) into options for the MariaDB/MySQL driver. */
function poolConfig() {
  const raw = process.env.DATABASE_URL;
  if (!raw) throw new Error("DATABASE_URL is not set — add it to .env.local");
  const url = new URL(raw);
  return {
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.replace(/^\//, ""),
    connectionLimit: 5,
    // MySQL 8's default login method (caching_sha2_password) over a non-TLS connection needs this.
    allowPublicKeyRetrieval: true,
  };
}

function createClient() {
  return new PrismaClient({ adapter: new PrismaMariaDb(poolConfig()) });
}

// One client per server process (dev hot-reload would otherwise open a new pool on every edit).
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
export const db = globalForPrisma.prisma ?? createClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
