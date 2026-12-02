import "server-only";
import { readServerEnv, type ServerEnv } from "@/lib/env";

export class NewsletterNotConfiguredError extends Error {
  constructor() {
    super("Newsletter sign-up is not set up.");
    this.name = "NewsletterNotConfiguredError";
  }
}

/** True when the shop can record newsletter sign-ups in Shopify. */
export function newsletterEnabled(env: ServerEnv = readServerEnv()): boolean {
  return Boolean(env.SHOPIFY_STORE_DOMAIN && env.SHOPIFY_ADMIN_ACCESS_TOKEN);
}

type UserError = { field?: string[] | null; message: string };

const createMutation = /* GraphQL */ `
  mutation NewsletterCreate($input: CustomerInput!) {
    customerCreate(input: $input) {
      customer {
        id
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const findQuery = /* GraphQL */ `
  query NewsletterFind($query: String!) {
    customers(first: 1, query: $query) {
      nodes {
        id
      }
    }
  }
`;

const consentMutation = /* GraphQL */ `
  mutation NewsletterConsent($input: CustomerEmailMarketingConsentUpdateInput!) {
    customerEmailMarketingConsentUpdate(input: $input) {
      userErrors {
        field
        message
      }
    }
  }
`;

/**
 * Records a newsletter sign-up as a Shopify customer with email marketing consent, so the owner
 * can email subscribers with Shopify Email. Uses the Admin API on the server only.
 */
export async function subscribeToNewsletter(
  email: string,
  options: { env?: ServerEnv; fetchImpl?: typeof fetch; now?: Date } = {},
): Promise<void> {
  const env = options.env ?? readServerEnv();
  if (!newsletterEnabled(env)) throw new NewsletterNotConfiguredError();
  const fetchImpl = options.fetchImpl ?? fetch;
  const endpoint = `https://${env.SHOPIFY_STORE_DOMAIN}/admin/api/${env.SHOPIFY_STOREFRONT_API_VERSION}/graphql.json`;

  async function admin<T>(query: string, variables: Record<string, unknown>): Promise<T> {
    const res = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": env.SHOPIFY_ADMIN_ACCESS_TOKEN!,
      },
      body: JSON.stringify({ query, variables }),
    });
    if (!res.ok) throw new Error(`Admin API responded ${res.status}`);
    const body = (await res.json()) as { data?: T; errors?: { message: string }[] };
    if (body.errors?.length || !body.data) throw new Error("Admin API returned an error");
    return body.data;
  }

  const consent = {
    marketingState: "SUBSCRIBED",
    marketingOptInLevel: "SINGLE_OPT_IN",
    consentUpdatedAt: (options.now ?? new Date()).toISOString(),
  };

  const created = await admin<{ customerCreate: { userErrors: UserError[] } }>(createMutation, {
    input: { email, emailMarketingConsent: consent, tags: ["newsletter"] },
  });
  const errors = created.customerCreate.userErrors;
  if (!errors.length) return;

  // Already a customer: update their consent instead of creating a duplicate.
  if (!errors.some((e) => /taken/i.test(e.message))) throw new Error("Shopify rejected the sign-up");
  const found = await admin<{ customers: { nodes: { id: string }[] } }>(findQuery, {
    query: `email:"${email.replace(/["\\]/g, "")}"`,
  });
  const id = found.customers.nodes[0]?.id;
  if (!id) throw new Error("Existing customer not found");
  const updated = await admin<{ customerEmailMarketingConsentUpdate: { userErrors: UserError[] } }>(
    consentMutation,
    { input: { customerId: id, emailMarketingConsent: consent } },
  );
  if (updated.customerEmailMarketingConsentUpdate.userErrors.length) {
    throw new Error("Shopify rejected the consent update");
  }
}
