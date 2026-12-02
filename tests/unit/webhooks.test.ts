// @vitest-environment node
import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { tagsForTopic, verifyShopifyWebhook } from "@/lib/shopify/webhooks";

// Clearly fake signing key for tests only.
const secret = "fake-test-signing-key";
const sign = (body: string, key = secret) => createHmac("sha256", key).update(body, "utf8").digest("base64");

describe("verifyShopifyWebhook", () => {
  const body = JSON.stringify({ handle: "silk-scarf" });

  it("accepts a correctly signed body", () => {
    expect(verifyShopifyWebhook(body, sign(body), secret)).toBe(true);
  });

  it("rejects a tampered body, a wrong key, or a missing header", () => {
    expect(verifyShopifyWebhook(body + " ", sign(body), secret)).toBe(false);
    expect(verifyShopifyWebhook(body, sign(body, "another-key"), secret)).toBe(false);
    expect(verifyShopifyWebhook(body, null, secret)).toBe(false);
    expect(verifyShopifyWebhook(body, "not-base64!!", secret)).toBe(false);
  });
});

describe("tagsForTopic", () => {
  it("refreshes the product and every listing when a product changes", () => {
    expect(tagsForTopic("products/update", { handle: "silk-scarf" })).toEqual([
      "products",
      "product:silk-scarf",
    ]);
  });

  it("refreshes a collection by handle", () => {
    expect(tagsForTopic("collections/update", { handle: "luxury-gifts" })).toEqual([
      "products",
      "collection:luxury-gifts",
    ]);
  });

  it("ignores topics it doesn't handle", () => {
    expect(tagsForTopic("orders/create", {})).toEqual([]);
  });
});
