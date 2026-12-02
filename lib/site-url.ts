/**
 * Canonical site URL. Set NEXT_PUBLIC_SITE_URL per environment
 * (preview, staging, production). Falls back to localhost in development.
 */
export function siteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL;
  if (fromEnv && /^https?:\/\//.test(fromEnv)) return fromEnv.replace(/\/$/, "");
  return "http://localhost:3000";
}
