/** Brand facts used across metadata, header and footer. Approved in the blueprint. */
export const brand = {
  name: "Cozy Gifting",
  tagline: "Where Every Gift Becomes Extraordinary.",
  heroHeadline: "Make Someone's World a Little More Wonderful.",
  domain: "cozygifting.com",
  /** Public support address, shown on the site. Null until the owner confirms which address to publish. */
  supportEmail: "cozygifting.com@gmail.com" as string | null,
  markets: [
    { country: "US", currency: "USD", locale: "en-US" },
    { country: "GB", currency: "GBP", locale: "en-GB" },
    { country: "AU", currency: "AUD", locale: "en-AU" },
    { country: "CA", currency: "CAD", locale: "en-CA" },
  ],
} as const;

export type MarketCountry = (typeof brand.markets)[number]["country"];
