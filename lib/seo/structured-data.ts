import { brand } from "@/lib/brand";
import type { Product } from "@/lib/shopify/types";

type Json = Record<string, unknown>;

/** JSON for a <script type="application/ld+json">, with "<" escaped so text can't close the tag. */
export function jsonLd(data: Json): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Plain text from Shopify's description HTML, for search results. */
export function plainText(html: string, max = 300): string {
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

/** Who we are, for search engines. Only facts the owner has confirmed. */
export function organizationData(siteUrl: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    name: brand.name,
    url: siteUrl,
    slogan: brand.tagline,
    ...(brand.supportEmail ? { email: brand.supportEmail } : {}),
  };
}

/** Site name and search box, so search engines can show "Cozy Gifting" and search the site. */
export function websiteData(siteUrl: string): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: brand.name,
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${siteUrl}/search?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

/**
 * A product with its real Shopify prices and stock. No ratings or reviews are included:
 * the shop has none yet, and inventing them is never allowed.
 */
export function productData(product: Product, siteUrl: string): Json {
  const url = `${siteUrl}/products/${product.handle}`;
  const description = product.seo.description ?? plainText(product.descriptionHtml);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    url,
    ...(description ? { description } : {}),
    ...(product.images.length ? { image: product.images.slice(0, 6).map((i) => i.url) } : {}),
    ...(product.vendor ? { brand: { "@type": "Brand", name: product.vendor } } : {}),
    offers: product.variants.map((v) => ({
      "@type": "Offer",
      url,
      name: v.title,
      price: v.price.amount,
      priceCurrency: v.price.currencyCode,
      availability: v.availableForSale ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    })),
  };
}
