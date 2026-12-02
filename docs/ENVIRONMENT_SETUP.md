# Environment setup

## Local

1. Install Node.js 22 or newer.
2. `npm ci`
3. Copy `.env.example` to `.env.local` and fill in values. `.env.local` is git-ignored.
4. `npm run dev`

## Variables

| Name                               | Where it is used | Secret  | Where to get it                                        |
| ---------------------------------- | ---------------- | ------- | ------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`             | Browser + server | No      | The URL of this environment                            |
| `SHOPIFY_STORE_DOMAIN`             | Server           | No      | Shopify admin → Settings → Domains (`*.myshopify.com`) |
| `SHOPIFY_STOREFRONT_API_VERSION`   | Server           | No      | Default `2026-10`; update quarterly with Shopify       |
| `SHOPIFY_STOREFRONT_PRIVATE_TOKEN` | Server           | **Yes** | Shopify admin → Headless app → Storefront API          |
| `CG_ALLOW_INDEXING`                | Server           | No      | `true` only on the live production site                |

Rules:

- Only variables prefixed `NEXT_PUBLIC_` reach the browser. Secrets never use that prefix.
- On hosting, set values in the dashboard's environment settings, separately for preview and production.
- Never paste secrets into chat, issues or commits.
- `lib/env.ts` validates variables at runtime and reports only the names of invalid ones.
