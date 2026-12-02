import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

/** Grows as pages are built; product and collection URLs come from Shopify in Phase 4. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl()}/`, changeFrequency: "weekly", priority: 1 }];
}
