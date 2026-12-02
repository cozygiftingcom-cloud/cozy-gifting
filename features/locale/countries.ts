import { brand, type MarketCountry } from "@/lib/brand";

/** Countries Cozy Gifting ships to, in the order shown to shoppers. */
export const countries: { code: MarketCountry; name: string }[] = [
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "AU", name: "Australia" },
  { code: "CA", name: "Canada" },
];

export const DEFAULT_COUNTRY: MarketCountry = "US";
export const COUNTRY_COOKIE = "cg_country";

const codes = new Set<string>(brand.markets.map((m) => m.country));

/** A supported country code, or null. Accepts any case; "UK" means GB. */
export function parseCountry(value: string | null | undefined): MarketCountry | null {
  if (!value) return null;
  const code = value.trim().toUpperCase().replace(/^UK$/, "GB");
  return codes.has(code) ? (code as MarketCountry) : null;
}

/** Full name of a currency, such as "US dollars", for honest "charged in" messages. */
export function currencyName(code: string, locale = "en-US"): string {
  try {
    const name = new Intl.DisplayNames([locale], { type: "currency" }).of(code);
    return name ? `${name.replace(/^US Dollar$/, "US dollars")} (${code})` : code;
  } catch {
    return code;
  }
}
