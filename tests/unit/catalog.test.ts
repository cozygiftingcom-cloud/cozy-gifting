import { describe, expect, it } from "vitest";
import { fromShopify, normaliseProduct } from "@/lib/shopify/catalog";
import { ShopifyNotConfiguredError, ShopifyRequestError } from "@/lib/shopify/client";

describe("fromShopify", () => {
  it("reports not-connected instead of inventing data when Shopify isn't linked", async () => {
    const result = await fromShopify(async () => {
      throw new ShopifyNotConfiguredError();
    });
    expect(result).toEqual({ status: "not-connected" });
  });

  it("lets real request failures surface", async () => {
    await expect(
      fromShopify(async () => {
        throw new ShopifyRequestError("Storefront API responded 500", 500);
      }),
    ).rejects.toBeInstanceOf(ShopifyRequestError);
  });
});

describe("normaliseProduct", () => {
  it("flattens Shopify connections and option values", () => {
    const money = { amount: "10.0", currencyCode: "USD" };
    const product = normaliseProduct({
      id: "gid://shopify/Product/1",
      handle: "test-item",
      title: "Test item",
      availableForSale: true,
      featuredImage: null,
      priceRange: { minVariantPrice: money, maxVariantPrice: money },
      descriptionHtml: "",
      vendor: "Test vendor",
      productType: "",
      tags: [],
      seo: { title: null, description: null },
      images: { nodes: [] },
      options: [{ name: "Colour", optionValues: [{ name: "Navy" }, { name: "Gold" }] }],
      variants: { nodes: [] },
    });
    expect(product.options).toEqual([{ name: "Colour", values: ["Navy", "Gold"] }]);
    expect(product.images).toEqual([]);
  });
});
