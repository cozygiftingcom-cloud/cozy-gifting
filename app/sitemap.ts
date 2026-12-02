import type { MetadataRoute } from "next";
import { categoryListings, occasionListings, recipientListings } from "@/lib/collections";
import { siteUrl } from "@/lib/site-url";

const contentPaths = [
  "/gift-finder",
  "/corporate",
  "/about",
  "/contact",
  "/faq",
  "/magazine",
  ...["privacy", "terms", "shipping", "returns", "cancellation", "cookies"].map((p) => `/policies/${p}`),
];

/** Public, indexable pages. Product URLs are added from Shopify in Phase 4. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    ...[...categoryListings, ...occasionListings, ...recipientListings].map((l) => ({
      url: `${base}${l.path}`,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...contentPaths.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
