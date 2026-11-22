import "server-only";
import { timingSafeEqual } from "node:crypto";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, SESSION_HOURS, signSession, verifySession } from "./token";

/**
 * Single admin account from the environment:
 *   ADMIN_EMAIL     the login email
 *   ADMIN_PASSWORD  a bcrypt hash (recommended, starts with $2) or a plain password
 */
export async function checkCredentials(email: string, password: string): Promise<boolean> {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) return false;
  const emailOk = email.trim().toLowerCase() === adminEmail;
  let passwordOk: boolean;
  if (adminPassword.startsWith("$2")) {
    passwordOk = await bcrypt.compare(password, adminPassword);
  } else {
    const a = Buffer.from(password);
    const b = Buffer.from(adminPassword);
    passwordOk = a.length === b.length && timingSafeEqual(a, b);
  }
  return emailOk && passwordOk;
}

export async function createSession(email: string) {
  (await cookies()).set(SESSION_COOKIE, await signSession(email), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_HOURS * 60 * 60,
  });
}

export async function deleteSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

export async function getAdmin(): Promise<string | null> {
  return verifySession((await cookies()).get(SESSION_COOKIE)?.value);
}

/** Use at the top of every admin page and server action. Redirects to the login page when signed out. */
export async function requireAdmin(): Promise<string> {
  const email = await getAdmin();
  if (!email) redirect("/admin/login");
  return email;
}
