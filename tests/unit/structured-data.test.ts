import { describe, expect, it } from "vitest";
import { jsonLd, organizationData, plainText, productData, websiteData } from "@/lib/seo/structured-data";
import type { Product } from "@/lib/shopify/types";

const product = {
  id: "gid://shopify/Product/1",
  handle: "lavender-candle",
  title: "Lavender candle",
  availableForSale: true,
  featuredImage: null,
  priceRange: {
    minVariantPrice: { amount: "35.0", currencyCode: "USD" },
    maxVariantPrice: { amount: "35.0", currencyCode: "USD" },
  },
  descriptionHtml: "<p>Hand-poured <strong>soy</strong> wax &amp; lavender.</p>",
  vendor: "Cozy Gifting",
  productType: "Candle",
  tags: [],
  images: [{ url: "https://cdn.shopify.com/c.jpg", altText: null, width: 800, height: 800 }],
  models: [],
  options: [],
  variants: [
    {
      id: "gid://shopify/ProductVariant/1",
      title: "Default Title",
      availableForSale: false,
      price: { amount: "35.0", currencyCode: "USD" },
      compareAtPrice: null,
      selectedOptions: [],
    },
  ],
  seo: { title: null, description: null },
} as unknown as Product;

describe("structured data", () => {
  it("describes a product with Shopify's own price and stock, and no invented ratings", () => {
    const data = productData(product, "https://cozygifting.com");
    expect(data).toMatchObject({
      "@type": "Product",
      name: "Lavender candle",
      url: "https://cozygifting.com/products/lavender-candle",
      description: "Hand-poured soy wax & lavender.",
      offers: [{ price: "35.0", priceCurrency: "USD", availability: "https://schema.org/OutOfStock" }],
    });
    expect(data).not.toHaveProperty("aggregateRating");
    expect(data).not.toHaveProperty("review");
  });

  it("can't be used to break out of the script tag", () => {
    const out = jsonLd({ name: "</script><script>alert(1)</script>" });
    expect(out).not.toContain("</script>");
    expect(JSON.parse(out).name).toBe("</script><script>alert(1)</script>");
  });

  it("describes the shop and its search", () => {
    expect(organizationData("https://x.test")).toMatchObject({
      "@type": "OnlineStore",
      email: "support@cozygifting.com",
    });
    expect(JSON.stringify(websiteData("https://x.test"))).toContain(
      "https://x.test/search?q={search_term_string}",
    );
  });

  it("shortens long descriptions", () => {
    expect(plainText(`<p>${"a".repeat(400)}</p>`, 50)).toHaveLength(50);
  });
});
