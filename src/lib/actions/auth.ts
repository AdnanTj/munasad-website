"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { checkCredentials, createSession, deleteSession } from "@/lib/auth/session";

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

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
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
