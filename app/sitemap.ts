import type { MetadataRoute } from "next";
import { categoryListings, occasionListings, recipientListings } from "@/lib/collections";
import { getCollection, getMagazineArticles } from "@/lib/shopify/catalog";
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

/** Public, indexable pages, including every published product and Gift Magazine story. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const catalogue = await getCollection("all");
  const products = catalogue.status === "ok" ? (catalogue.data?.products ?? []) : [];
  const magazine = await getMagazineArticles();
  const articles = magazine.status === "ok" ? magazine.data : [];
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    ...[...categoryListings, ...occasionListings, ...recipientListings].map((l) => ({
      url: `${base}${l.path}`,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...contentPaths.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...products.map((p) => ({
      url: `${base}/products/${p.handle}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...articles.map((a) => ({
      url: `${base}/magazine/${a.handle}`,
      lastModified: a.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
