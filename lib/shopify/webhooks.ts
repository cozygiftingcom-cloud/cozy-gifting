import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Checks Shopify's X-Shopify-Hmac-Sha256 header: a base64 HMAC-SHA256 of the raw request body,
 * signed with the webhook signing key. Anything that fails is rejected before its content is used.
 */
export function verifyShopifyWebhook(rawBody: string, hmacHeader: string | null, secret: string): boolean {
  if (!hmacHeader || !secret) return false;
  const expected = createHmac("sha256", secret).update(rawBody, "utf8").digest();
  const received = Buffer.from(hmacHeader, "base64");
  return received.length === expected.length && timingSafeEqual(received, expected);
}

/** Cache tags to refresh for a webhook topic, e.g. "products/update". */
export function tagsForTopic(topic: string | null, payload: { handle?: unknown }): string[] {
  const handle = typeof payload.handle === "string" ? payload.handle : null;
  if (topic?.startsWith("products/")) return ["products", ...(handle ? [`product:${handle}`] : [])];
  if (topic?.startsWith("collections/")) return ["products", ...(handle ? [`collection:${handle}`] : [])];
  if (topic?.startsWith("inventory_levels/")) return ["products"];
  return [];
}
