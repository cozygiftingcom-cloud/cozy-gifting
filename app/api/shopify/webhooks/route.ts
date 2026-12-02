import { revalidateTag } from "next/cache";
import { readServerEnv } from "@/lib/env";
import { tagsForTopic, verifyShopifyWebhook } from "@/lib/shopify/webhooks";

/**
 * Shopify calls this when products, collections or stock change, so the site refreshes
 * its cached catalogue within seconds instead of waiting for the hourly refresh.
 */
export async function POST(request: Request) {
  const secret = readServerEnv().SHOPIFY_WEBHOOK_SECRET;
  if (!secret) return new Response("Webhooks are not configured", { status: 503 });

  const body = await request.text();
  if (!verifyShopifyWebhook(body, request.headers.get("x-shopify-hmac-sha256"), secret)) {
    return new Response("Invalid signature", { status: 401 });
  }

  let payload: { handle?: unknown } = {};
  try {
    payload = JSON.parse(body);
  } catch {
    // Signed but not JSON: still refresh by topic.
  }
  for (const tag of tagsForTopic(request.headers.get("x-shopify-topic"), payload)) {
    revalidateTag(tag, "max");
  }
  return new Response(null, { status: 204 });
}
