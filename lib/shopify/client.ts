import "server-only";
import { readServerEnv, type ServerEnv } from "@/lib/env";

export class ShopifyNotConfiguredError extends Error {
  constructor() {
    super("Shopify is not connected yet. See docs/ENVIRONMENT_SETUP.md.");
    this.name = "ShopifyNotConfiguredError";
  }
}

export class ShopifyRequestError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = "ShopifyRequestError";
  }
}

type GraphQLResponse<T> = {
  data?: T;
  errors?: { message: string }[];
};

/**
 * Minimal Storefront API client used from server code only.
 * Uses the private Storefront token, which must never reach the browser.
 */
export async function storefrontFetch<T>(
  query: string,
  variables: Record<string, unknown> = {},
  options: { env?: ServerEnv; fetchImpl?: typeof fetch; headers?: Record<string, string> } = {},
): Promise<T> {
  const env = options.env ?? readServerEnv();
  const fetchImpl = options.fetchImpl ?? fetch;
  if (!env.SHOPIFY_STORE_DOMAIN || !env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN) {
    throw new ShopifyNotConfiguredError();
  }

  const endpoint = `https://${env.SHOPIFY_STORE_DOMAIN}/api/${env.SHOPIFY_STOREFRONT_API_VERSION}/graphql.json`;
  const response = await fetchImpl(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Shopify-Storefront-Private-Token": env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN,
      ...options.headers,
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new ShopifyRequestError(`Storefront API responded ${response.status}`, response.status);
  }

  const body = (await response.json()) as GraphQLResponse<T>;
  if (body.errors?.length) {
    throw new ShopifyRequestError(body.errors.map((e) => e.message).join("; "));
  }
  if (!body.data) {
    throw new ShopifyRequestError("Storefront API returned no data");
  }
  return body.data;
}
