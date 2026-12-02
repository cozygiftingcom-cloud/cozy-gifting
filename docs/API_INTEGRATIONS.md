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
