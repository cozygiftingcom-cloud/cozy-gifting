import "server-only";
import { cookies, headers } from "next/headers";
import type { MarketCountry } from "@/lib/brand";
import { COUNTRY_COOKIE, DEFAULT_COUNTRY, parseCountry } from "@/features/locale/countries";

/**
 * The country the shopper is shipping to: their saved choice, else the country their
 * host reports (Vercel or Cloudflare), else the United States.
 */
export async function getCountry(): Promise<MarketCountry> {
  const saved = parseCountry((await cookies()).get(COUNTRY_COOKIE)?.value);
  if (saved) return saved;
  const h = await headers();
  return parseCountry(h.get("x-vercel-ip-country") ?? h.get("cf-ipcountry")) ?? DEFAULT_COUNTRY;
}
