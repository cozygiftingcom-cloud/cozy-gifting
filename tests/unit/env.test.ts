import { describe, expect, it } from "vitest";
import { readServerEnv } from "@/lib/env";

describe("readServerEnv", () => {
  it("allows Shopify settings to be missing before Phase 4", () => {
    const env = readServerEnv({});
    expect(env.SHOPIFY_STORE_DOMAIN).toBeUndefined();
    expect(env.SHOPIFY_STOREFRONT_API_VERSION).toBe("2026-10");
  });

  it("rejects a non-myshopify domain and names only the field, never the value", () => {
    const badValue = "my-store.example.com";
    try {
      readServerEnv({ SHOPIFY_STORE_DOMAIN: badValue });
      throw new Error("expected failure");
    } catch (error) {
      const message = (error as Error).message;
      expect(message).toContain("SHOPIFY_STORE_DOMAIN");
      expect(message).not.toContain(badValue);
    }
  });
});
