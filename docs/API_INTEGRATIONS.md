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

## Cart and checkout (`lib/shopify/cart.ts`, `features/cart/`)

- The cart lives in Shopify (Storefront Cart API). The site keeps only its id, in an httpOnly `cg_cart` cookie
  (14 days).
- Server actions `addToCart` and `updateCartLine` validate input with zod (Shopify IDs, quantity 0–20) and pass
  the shopper's IP as `Shopify-Storefront-Buyer-IP`, as Shopify asks for private-token requests.
- "Checkout securely" sends the shopper to `cart.checkoutUrl`: Shopify's own checkout. Card details never touch
  this site.
- **Before launch:** Shopify currently builds checkout links on `cozygifting.com`. When the headless site takes
  that domain, set Shopify's checkout to a subdomain (e.g. `checkout.cozygifting.com`) so checkout keeps working.

## Webhooks (`app/api/shopify/webhooks/route.ts`)

Shopify calls `POST /api/shopify/webhooks` on product, collection and inventory changes. The route verifies the
`X-Shopify-Hmac-Sha256` signature with `SHOPIFY_WEBHOOK_SECRET` (timing-safe) before reading anything, then
refreshes the matching cache tags. Without the secret it answers 503; a bad signature gets 401.

Set up once the site has a public URL (Phase 10): Shopify admin → Settings → Notifications → Webhooks → create
webhooks (JSON) for `Product creation`, `Product update`, `Product deletion`, `Collection creation`,
`Collection update`, `Collection deletion` and `Inventory level update`, all pointing at
`https://<site>/api/shopify/webhooks`. Copy the signing key shown there into `SHOPIFY_WEBHOOK_SECRET`.

## Gift Assistant (`features/gift-assistant/`, `lib/ai/workers-ai.ts`)

- Cloudflare Workers AI REST API, free plan (10,000 neurons a day), model `@cf/meta/llama-3.1-8b-instruct-fp8-fast`.
- Needs `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_AI_TOKEN` (server only). Without them the assistant says it opens soon.
- Step 1: the AI turns the request into a recipient, occasion, maximum budget and keywords, limited to the site's own choices.
- Step 2: the site searches Shopify (collections, then keyword search), keeping in-stock gifts within budget.
- Step 3: the AI picks up to four of those gifts by number and gives a reason. Unknown numbers are dropped;
  reasons with prices, links, delivery times or guarantees are removed. If step 3 fails, real matches show without reasons.
- A 429 or error (for example the daily allowance used up) sends shoppers to the quiz Gift Finder.

## Gift Magazine

- Stories come from the Shopify blog with handle `magazine` (Shopify Admin → Content → Blog posts).
- `/magazine` lists the newest 24; `/magazine/<handle>` shows a story. Cached for an hour.

## Live store check (2 Dec 2026)

Every query and mutation in `lib/shopify/queries.ts` and `lib/shopify/cart-queries.ts` was run against the real
store and accepted by Shopify's schema.
