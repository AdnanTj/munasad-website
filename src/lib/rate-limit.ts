import "server-only";
import { headers } from "next/headers";

/**
 * Small in-memory fixed-window rate limiter, keyed by client IP.
 * Good enough for a single server process; behind several instances use a shared store (e.g. Redis).
 */
const buckets = new Map<string, { count: number; resetAt: number }>();

/**
 * Best-effort client IP. Prefers x-real-ip (set by Vercel and typical nginx configs), then the
 * LAST x-forwarded-for entry, which is the one our own proxy appended. The first entry is whatever
 * the client sent, so trusting it would let anyone dodge the limits with a fake value each time.
 */
export async function clientIp() {
  const h = await headers();
  const realIp = h.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = h
    .get("x-forwarded-for")
    ?.split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return forwarded?.at(-1) || "local";
}

/** Returns true if this request is allowed; false once `limit` hits within `windowMs`. */
export async function rateLimit(name: string, limit: number, windowMs: number): Promise<boolean> {
  const key = `${name}:${await clientIp()}`;
  const now = Date.now();

  // Occasional sweep so the map can't grow without bound.
  if (buckets.size > 5000) for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);

  const b = buckets.get(key);
  if (!b || b.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  b.count += 1;
  return b.count <= limit;
}
