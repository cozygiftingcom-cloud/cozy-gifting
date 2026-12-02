# Environment setup

## Local

1. Install Node.js 22 or newer.
2. `npm ci`
3. Copy `.env.example` to `.env.local` and fill in values. `.env.local` is git-ignored.
4. `npm run dev`

## Variables

| Name                               | Where it is used | Secret  | Where to get it                                                          |
| ---------------------------------- | ---------------- | ------- | ------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`             | Browser + server | No      | The URL of this environment                                              |
| `SHOPIFY_STORE_DOMAIN`             | Server           | No      | Shopify admin → Settings → Domains (`*.myshopify.com`)                   |
| `SHOPIFY_STOREFRONT_API_VERSION`   | Server           | No      | Default `2026-10`; update quarterly with Shopify                         |
| `SHOPIFY_STOREFRONT_PRIVATE_TOKEN` | Server           | **Yes** | Shopify admin → Headless app → Storefront API                            |
| `SHOPIFY_ADMIN_ACCESS_TOKEN`       | Server           | **Yes** | Shopify admin → Apps → Develop apps, `write_customers` only (newsletter) |
| `SHOPIFY_WEBHOOK_SECRET`           | Server           | **Yes** | Shopify admin → Settings → Notifications → Webhooks                      |
| `CLOUDFLARE_ACCOUNT_ID`            | Server           | No      | Cloudflare dashboard (Gift Assistant, free plan)                         |
| `CLOUDFLARE_AI_TOKEN`              | Server           | **Yes** | Cloudflare → My Profile → API Tokens, Workers AI                         |
| `CG_ALLOW_INDEXING`                | Server           | No      | `true` only on the live production site                                  |

Rules:

- Only variables prefixed `NEXT_PUBLIC_` reach the browser. Secrets never use that prefix.
- On hosting, set values in the dashboard's environment settings, separately for preview and production.
- Never paste secrets into chat, issues or commits.
- `lib/env.ts` validates variables at runtime and reports only the names of invalid ones.

## Cloud development container

The Default cloud environment holds `SHOPIFY_STORE_DOMAIN` and `SHOPIFY_STOREFRONT_PRIVATE_TOKEN` and allows the
store's `*.myshopify.com` host. Node's built-in fetch only uses the container's proxy with `NODE_USE_ENV_PROXY=1`,
so run `NODE_USE_ENV_PROXY=1 npm run build` / `npm run start` to read the live store. Browser tests run against
the "store not connected" and "assistant not set up" states, like CI: build and test with the Shopify and
Cloudflare variables unset (see TESTING.md).
