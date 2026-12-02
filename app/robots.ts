import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV === "production" || process.env.CG_ALLOW_INDEXING === "true";
  return isProduction
    ? {
        rules: [{ userAgent: "*", allow: "/", disallow: ["/design-system", "/api/"] }],
        sitemap: `${siteUrl()}/sitemap.xml`,
      }
    : { rules: [{ userAgent: "*", disallow: "/" }] };
}
