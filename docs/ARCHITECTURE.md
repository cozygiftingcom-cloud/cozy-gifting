# Architecture

## Overview

```
Shopper (browser)
   │
   ▼
Next.js storefront ──────────────► Shopify Storefront API (products, cart, customer accounts)
   │  pages + 3D (public data only)            │
   │                                           ▼
   │                                  Shopify checkout ──► PayPal / Razorpay
   ▼
Server routes (secrets live here) ───► Shopify Admin API (orders, returns, metafields)
                                   └─► Email service, optional AI provider
```

## Rules

1. Shopify is the source of truth for products, inventory, orders, customers and checkout.
2. Public storefront reads use the Storefront API. Admin API calls run only on the server.
3. Secrets come from environment variables, validated by `lib/env.ts`, which imports `server-only` so a client
   component that imports it fails the build.
4. No database at launch. Wishlists, gift lists and reminders are stored in Shopify customer metafields.
   A database is added only when a feature genuinely needs one (decision recorded here first).
5. Webhooks verify Shopify's HMAC signature before doing anything.
6. Each feature lives in `features/<name>/` with its own components, server code and tests.

## Decisions log

| Date       | Decision                                                                                     | Why                                                                         |
| ---------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 2026-12-02 | Headless Next.js storefront over a Shopify theme                                             | The 3D gift-world experience is not practical inside a theme                |
| 2026-12-02 | Next.js 16 App Router; Shopify reads cached with `unstable_cache` (`lib/cache.ts`)           | Cache Components hang on Cloudflare Workers today (OpenNext #1464, #1518)   |
| 2026-12-02 | Host on Cloudflare Workers (free) with OpenNext                                              | Owner's choice; the free plan allows commercial use, unlike Vercel Hobby    |
| 2026-12-02 | Tailwind CSS v4 with CSS-variable design tokens (`styles/tokens.css`)                        | One token source for CSS, Tailwind and 3D materials                         |
| 2026-12-02 | GSAP for scroll/timeline animation; Framer Motion only for small UI transitions              | Avoid two libraries doing the same job                                      |
| 2026-12-02 | Provisional fonts: Fraunces (display) and Inter (body), self-hosted via `next/font`          | Free, fast, no requests to Google from shoppers; final pick in Phase 2      |
| 2026-12-02 | Vitest (unit) + Playwright (browser, desktop and mobile)                                     | Fast logic tests plus real-browser checks                                   |
| 2026-12-02 | Checkout charges in one currency (USD); other currencies are display-only until confirmed    | Shopify Payments is not available to India-registered businesses            |
| 2026-12-02 | Catalogue reads return a "not-connected" status instead of throwing or faking data           | Pages stay honest before Shopify is linked                                  |
| 2026-12-02 | `proxy.ts` returns 404 for unknown collection, occasion, recipient and policy slugs          | Streamed pages can't change status after they start; avoids soft 404s       |
| 2026-12-02 | Policy text lives in Shopify (built-in policies + Pages)                                     | Owner edits legal text in Shopify Admin; the site never invents it          |
| 2026-12-02 | Cart in Shopify's Cart API, id in an httpOnly cookie; checkout on Shopify's checkout         | No card data on our servers; Shopify handles tax, shipping and payment      |
| 2026-12-02 | Webhook route verifies HMAC, then refreshes cache tags                                       | Catalogue changes appear within seconds without rebuilding                  |
| 2026-12-02 | Store currency USD (owner decision)                                                          | Single checkout currency for US/UK/AU/CA buyers without Shopify Payments    |
| 2026-12-02 | 3D with three.js + React Three Fiber, procedural hero box, lazily loaded with fallbacks      | No model download for the hero; the page works fully without 3D             |
| 2026-12-02 | Product 3D models come from Shopify media (GLB), viewed with three.js's own loader           | Owner uploads models in Shopify Admin; no extra paid service or library     |
| 2026-12-02 | Wishlist stored in the browser as product ids; details re-read from Shopify                  | Works without an account, never shows stale prices; account sync later      |
| 2026-12-02 | Accounts and order tracking use Shopify's hosted customer accounts                           | No passwords or order data on our servers; free; live tracking from Shopify |
| 2026-12-02 | "Ship to" country in an httpOnly cookie, sent to Shopify as the cart's buyer country         | Checkout opens in the right country; prices stay in the store currency      |
| 2026-12-02 | Corporate quotes open the shopper's email app (mailto) to the support inbox                  | Free, no third party sees enquiries, no email sending on our servers        |
| 2026-12-02 | Search suggestions through a cached `/api/search/suggest` route (Shopify predictive search)  | Token stays on the server; results cached for a minute                      |
| 2026-12-02 | Gift Assistant on Cloudflare Workers AI free plan (owner: "use free models")                 | ₹0; free-plan requests fail instead of billing                              |
| 2026-12-02 | AI never writes product data: it reads the request, the site searches Shopify, AI only picks | No invented products, prices or promises; reasons are filtered              |
| 2026-12-02 | Gemini free tier not used                                                                    | Google may train on free-tier data, and free tier can't serve UK users      |
| 2026-12-02 | Gift Magazine stories live in Shopify's blog "magazine"                                      | Owner writes and publishes in Shopify Admin; no extra CMS                   |
| 2026-12-02 | GSAP not added yet: the hero animation runs in the 3D render loop                            | Fewer downloads; add GSAP only when a page needs timeline animation         |
