# API integrations

| Integration            | Status                      | Where                   | Notes                                                                  |
| ---------------------- | --------------------------- | ----------------------- | ---------------------------------------------------------------------- |
| Shopify Storefront API | Client ready, not connected | `lib/shopify/client.ts` | Server-only; uses the private Storefront token. Connect in Phase 4.    |
| Shopify Admin API      | Not started                 |                         | Phase 6 (returns, metafields). Server-only.                            |
| Customer Account API   | Not started                 |                         | Phase 6 (login, orders, addresses).                                    |
| Payments               | Not started                 | Shopify checkout        | PayPal Business India first; Razorpay if approved. No custom payments. |
| Reviews                | Not chosen                  |                         | Free plan of a review app first; paid features need owner approval.    |
| Email                  | Not chosen                  |                         | Free tier for quote and return notifications.                          |
| AI Gift Assistant      | Not started                 |                         | Rule-based first; model provider swappable; paid use needs approval.   |
| Suppliers              | Not started                 |                         | Via official Shopify apps; no auto-publishing or price changes.        |
| Analytics              | Not started                 |                         | GA4 + Search Console, consent-aware.                                   |

## Shopify Storefront client

`storefrontFetch(query, variables)` posts to
`https://{SHOPIFY_STORE_DOMAIN}/api/{SHOPIFY_STOREFRONT_API_VERSION}/graphql.json` with the
`Shopify-Storefront-Private-Token` header. It throws:

- `ShopifyNotConfiguredError` when the store is not configured (pages must show an honest fallback, never fake data);
- `ShopifyRequestError` for HTTP or GraphQL errors.

Required Shopify permissions are listed here as each feature is connected.

## Catalogue reads (`lib/shopify/catalog.ts`)

Each read returns `{ status: "ok", data }` or `{ status: "not-connected" }`, so pages show an honest
"arriving soon" state before the store is linked. Reads are cached for hours (`"use cache"`) and tagged
(`products`, `collection:<handle>`, `product:<handle>`, `policies`) for webhook revalidation in Phase 4.
The GraphQL documents in `lib/shopify/queries.ts` are checked against the real store in Phase 4.

### Collections to create in Shopify

| Site page                 | Shopify collection handle                                         |
| ------------------------- | ----------------------------------------------------------------- |
| `/collections/all`        | none (lists every product)                                        |
| `/collections/<category>` | same as the URL, e.g. `luxury-gifts`, `personalized-gifts`        |
| `/occasions/<occasion>`   | `<occasion>-gifts`, e.g. `birthday-gifts`, `valentines-day-gifts` |
| `/recipients/<recipient>` | `gifts-<recipient>`, e.g. `gifts-for-her`, `gifts-for-teams`      |

The full list is generated from `lib/collections.ts`.

### Policies

Privacy, Terms, Shipping and Returns & Refund come from Shopify Admin > Settings > Policies. Cancellation and
Cookie policies are Shopify Pages with handles `cancellation-policy` and `cookies-policy`. The site never
writes policy text itself.
