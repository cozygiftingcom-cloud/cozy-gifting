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

  it("treats blank values copied from the example file as not set", () => {
    const env = readServerEnv({
      CLOUDFLARE_ACCOUNT_ID: "",
      CLOUDFLARE_AI_TOKEN: "",
      SHOPIFY_WEBHOOK_SECRET: "",
    });
    expect(env.CLOUDFLARE_ACCOUNT_ID).toBeUndefined();
    expect(env.CLOUDFLARE_AI_TOKEN).toBeUndefined();
  });

  it("rejects a malformed Cloudflare account id without printing it", () => {
    const badValue = "not-an-account-id";
    expect(() => readServerEnv({ CLOUDFLARE_ACCOUNT_ID: badValue })).toThrow(
      "Invalid server environment variables: CLOUDFLARE_ACCOUNT_ID",
    );
  });
});
