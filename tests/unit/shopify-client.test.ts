import { describe, expect, it, vi } from "vitest";
import { ShopifyNotConfiguredError, ShopifyRequestError, storefrontFetch } from "@/lib/shopify/client";

// Clearly fake test values; no real store is contacted (fetch is mocked).
const env = {
  SHOPIFY_STORE_DOMAIN: "test-store.myshopify.com",
  SHOPIFY_STOREFRONT_API_VERSION: "2026-10",
  SHOPIFY_STOREFRONT_PRIVATE_TOKEN: "fake-test-value",
};

describe("storefrontFetch", () => {
  it("refuses to run when Shopify is not configured", async () => {
    await expect(
      storefrontFetch("{ shop { name } }", {}, { env: { SHOPIFY_STOREFRONT_API_VERSION: "2026-10" } }),
    ).rejects.toBeInstanceOf(ShopifyNotConfiguredError);
  });

  it("calls the versioned endpoint with the private header", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify({ data: { shop: { name: "Test" } } }), { status: 200 }));
    const data = await storefrontFetch<{ shop: { name: string } }>(
      "{ shop { name } }",
      {},
      { env, fetchImpl },
    );
    expect(data.shop.name).toBe("Test");
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://test-store.myshopify.com/api/2026-10/graphql.json");
    expect(init.headers["Shopify-Storefront-Private-Token"]).toBe("fake-test-value");
  });

  it("surfaces GraphQL errors", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(
        new Response(JSON.stringify({ errors: [{ message: "Throttled" }] }), { status: 200 }),
      );
    await expect(storefrontFetch("{ shop { name } }", {}, { env, fetchImpl })).rejects.toThrow("Throttled");
  });

  it("surfaces HTTP failures", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response("nope", { status: 401 }));
    await expect(storefrontFetch("{ shop { name } }", {}, { env, fetchImpl })).rejects.toBeInstanceOf(
      ShopifyRequestError,
    );
  });
});
