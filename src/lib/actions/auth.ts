"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { checkCredentials, createSession, deleteSession } from "@/lib/auth/session";
import { clientIp } from "@/lib/rate-limit";

export type LoginState = { error?: string; email?: string };

// Basic brute-force protection: 5 failed attempts per IP → 15-minute lockout (per server process).
const attempts = new Map<string, { count: number; until: number }>();
const MAX_ATTEMPTS = 5;
const LOCK_MS = 15 * 60 * 1000;

const schema = z.object({
  email: z.string().trim().min(1).max(254),
  password: z.string().min(1).max(200),
});

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = schema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  const email = String(formData.get("email") ?? "");
  if (!parsed.success) return { error: "Enter your email and password.", email };

  const ip = await clientIp();
  const now = Date.now();
  // Occasional sweep so the map can't grow without bound.
  if (attempts.size > 5000) for (const [k, r] of attempts) if (r.until <= now) attempts.delete(k);
  const rec = attempts.get(ip);
  if (rec && rec.count >= MAX_ATTEMPTS && rec.until > now) {
    return { error: "Too many failed attempts. Please wait 15 minutes and try again.", email };
  }

  if (!(await checkCredentials(parsed.data.email, parsed.data.password))) {
    const count = rec && rec.until > now ? rec.count + 1 : 1;
    attempts.set(ip, { count, until: now + LOCK_MS });
    return { error: "Incorrect email or password.", email };
  }

  attempts.delete(ip);
  await createSession(parsed.data.email.trim().toLowerCase());
  redirect("/admin");
}

export async function logout() {
  await deleteSession();
  redirect("/admin/login");
}
