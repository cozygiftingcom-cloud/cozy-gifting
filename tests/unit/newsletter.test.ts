// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import {
  newsletterEnabled,
  NewsletterNotConfiguredError,
  subscribeToNewsletter,
} from "@/features/newsletter/subscribe";
import type { ServerEnv } from "@/lib/env";

const env = {
  SHOPIFY_STORE_DOMAIN: "test-shop.myshopify.com",
  SHOPIFY_STOREFRONT_API_VERSION: "2026-10",
  SHOPIFY_ADMIN_ACCESS_TOKEN: "test-admin-token",
} as ServerEnv;

const reply = (data: unknown) => new Response(JSON.stringify({ data }), { status: 200 });

describe("newsletter sign-up", () => {
  it("is off until the Admin token is set", async () => {
    expect(newsletterEnabled({ ...env, SHOPIFY_ADMIN_ACCESS_TOKEN: undefined })).toBe(false);
    await expect(
      subscribeToNewsletter("a@b.test", { env: { ...env, SHOPIFY_ADMIN_ACCESS_TOKEN: undefined } }),
    ).rejects.toBeInstanceOf(NewsletterNotConfiguredError);
  });

  it("creates a subscribed customer through the Admin API, server side", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValue(reply({ customerCreate: { customer: { id: "1" }, userErrors: [] } }));
    await subscribeToNewsletter("a@b.test", { env, fetchImpl, now: new Date("2026-12-02T00:00:00Z") });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://test-shop.myshopify.com/admin/api/2026-10/graphql.json");
    expect(init.headers["X-Shopify-Access-Token"]).toBe("test-admin-token");
    const body = JSON.parse(init.body);
    expect(body.variables.input).toEqual({
      email: "a@b.test",
      tags: ["newsletter"],
      emailMarketingConsent: {
        marketingState: "SUBSCRIBED",
        marketingOptInLevel: "SINGLE_OPT_IN",
        consentUpdatedAt: "2026-12-02T00:00:00.000Z",
      },
    });
  });

  it("updates consent for an existing customer instead of failing", async () => {
    const fetchImpl = vi
      .fn()
      .mockResolvedValueOnce(
        reply({
          customerCreate: {
            customer: null,
            userErrors: [{ field: ["email"], message: "Email has already been taken" }],
          },
        }),
      )
      .mockResolvedValueOnce(reply({ customers: { nodes: [{ id: "gid://shopify/Customer/9" }] } }))
      .mockResolvedValueOnce(reply({ customerEmailMarketingConsentUpdate: { userErrors: [] } }));
    await subscribeToNewsletter('a"b@c.test', { env, fetchImpl });
    expect(JSON.parse(fetchImpl.mock.calls[1][1].body).variables.query).toBe('email:"ab@c.test"');
    expect(JSON.parse(fetchImpl.mock.calls[2][1].body).variables.input.customerId).toBe(
      "gid://shopify/Customer/9",
    );
  });

  it("reports other Shopify errors", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response("", { status: 401 }));
    await expect(subscribeToNewsletter("a@b.test", { env, fetchImpl })).rejects.toThrow(
      "Admin API responded 401",
    );
  });
});
