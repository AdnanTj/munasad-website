/** Public base URL (no trailing slash). Set NEXT_PUBLIC_SITE_URL to the real domain in production. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/+$/,
  "",
);
