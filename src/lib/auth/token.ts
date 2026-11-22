import { SignJWT, jwtVerify } from "jose";

/** Session token helpers. Edge-safe (no Node APIs) so proxy.ts can use them too. */

export const SESSION_COOKIE = "mc_admin";
export const SESSION_HOURS = 8;

function key() {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32)
    throw new Error("AUTH_SECRET must be set to at least 32 characters in .env.local");
  return new TextEncoder().encode(secret);
}

export async function signSession(email: string) {
  return new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_HOURS}h`)
    .sign(key());
}

/** Returns the admin email for a valid, unexpired token; otherwise null. */
export async function verifySession(token: string | undefined): Promise<string | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    return typeof payload.email === "string" ? payload.email : null;
  } catch {
    return null;
  }
}
