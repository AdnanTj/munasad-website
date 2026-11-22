import "server-only";
import { createHash } from "node:crypto";

/**
 * Minimal Cloudinary helpers (signed REST API, no SDK).
 * Needs CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET in the environment.
 */

export const UPLOAD_FOLDER = "munasad/projects";

export function cloudinaryConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;
  return cloudName && apiKey && apiSecret ? { cloudName, apiKey, apiSecret } : null;
}

/** Cloudinary signature: SHA-1 of the alphabetically sorted params + API secret. */
export function sign(params: Record<string, string | number>, apiSecret: string) {
  const toSign = Object.keys(params)
    .sort()
    .map((k) => `${k}=${params[k]}`)
    .join("&");
  return createHash("sha1")
    .update(toSign + apiSecret)
    .digest("hex");
}

/** Deletes an uploaded image. Failures are logged, not thrown (the DB row is removed either way). */
export async function destroyImage(publicId: string) {
  const cfg = cloudinaryConfig();
  if (!cfg) return;
  const timestamp = Math.floor(Date.now() / 1000);
  const body = new URLSearchParams({
    public_id: publicId,
    timestamp: String(timestamp),
    api_key: cfg.apiKey,
    signature: sign({ public_id: publicId, timestamp }, cfg.apiSecret),
  });
  try {
    const res = await fetch(`https://api.cloudinary.com/v1_1/${cfg.cloudName}/image/destroy`, {
      method: "POST",
      body,
    });
    if (!res.ok) console.error("[cloudinary] destroy failed", res.status, await res.text());
  } catch (err) {
    console.error("[cloudinary] destroy failed", err);
  }
}
