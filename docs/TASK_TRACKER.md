# Task tracker

Status: ✅ done · 🔄 in progress · ⏳ blocked · ⬜ not started

## Phase 1: Foundation

| Task                                  | Role             | Status | Test                           |
| ------------------------------------- | ---------------- | ------ | ------------------------------ |
| Next.js + TypeScript + Tailwind setup | Frontend         | ✅     | Build passes                   |
| Design tokens                         | UI/UX            | ✅     | Visual check on /design-system |
| Shared UI components                  | Frontend         | ✅     | Unit tests                     |
| Env validation + Shopify client       | Backend/API      | ✅     | Unit tests (mocked network)    |
| Lint, format, unit and browser tests  | QA               | ✅     | All pass                       |
| Documentation set                     | Project Director | ✅     | Review                         |
| GitHub Actions CI                     | Project Director | 🔄     | Runs on first pull request     |
| GitHub repository                     | Owner            | ✅     | Created by owner               |

## Blocked on the owner

- Reconnect the Shopify connector; confirm whether a store exists.
- Payment provider applications (PayPal Business India, Razorpay).
- CA and bank answers on export compliance.
- Choose the single local folder for all Cozy Gifting files.
- Supply the logo (light and dark versions, plus a square icon).
- Support email and contact details to publish on the Contact page.
- Policy text (shipping, returns, cancellation, privacy, terms, cookies) reflecting real supplier arrangements.

## Phase 2: Brand and design

| Task                            | Role     | Status | Test                                  |
| ------------------------------- | -------- | ------ | ------------------------------------- |
| Logo                            | Owner    | ⏳     | Owner supplies; text placeholder used |
| Typography (Fraunces + Inter)   | UI/UX    | ✅     | Visual check                          |
| Header, mega menus, mobile menu | Frontend | ✅     | Browser tests                         |
| Drawer and modal                | Frontend | ✅     | Browser tests                         |
| Footer and announcement bar     | Frontend | ✅     | Browser tests                         |
| Homepage design prototype       | UI/UX    | ✅     | Screenshots on desktop/tablet/phone   |
| Owner design approval           | Owner    | ⏳     | Review screenshots                    |

## Phase 3: Core storefront pages

| Task                                     | Role        | Status | Test                           |
| ---------------------------------------- | ----------- | ------ | ------------------------------ |
| Catalogue data layer (Shopify-shaped)    | Backend/API | ✅     | Unit tests                     |
| Collection, occasion and recipient pages | Frontend    | ✅     | Browser tests                  |
| Product page layout                      | Frontend    | ✅     | Browser test on layout preview |
| Search and bag pages                     | Frontend    | ✅     | Browser tests                  |
| Content and coming-soon pages            | Frontend    | ✅     | Every link returns 200         |
| Policy pages (text from Shopify)         | Frontend    | ✅     | Browser test                   |
| Owner review                             | Owner       | ⏳     | Screenshots                    |

## Phase 4: Shopify connection

| Task                                | Role        | Status | Test                                      |
| ----------------------------------- | ----------- | ------ | ----------------------------------------- |
| Store connected (Headless channel)  | Owner       | ✅     | Live queries                              |
| Queries verified against live store | Backend/API | ✅     | Live check                                |
| Bag and checkout hand-off           | Frontend    | ✅     | Live smoke test; full test needs products |
| Webhook refresh (HMAC verified)     | Backend/API | ✅     | Unit tests                                |
| Store currency → USD                | Owner       | ⏳     | Owner changes in Shopify                  |
| Store name, policies                | Owner       | ⏳     | Shopify Settings                          |
| Products added in Shopify           | Owner       | ⏳     | Needed to test add-to-bag end to end      |
| Webhooks registered                 | Owner       | ⏳     | Needs public site URL (Phase 10)          |

## Phase 5: 3D experience

| Task                                                                           | Role     | Status | Test                                      |
| ------------------------------------------------------------------------------ | -------- | ------ | ----------------------------------------- |
| three.js + React Three Fiber, loaded lazily                                    | Frontend | ✅     | Not in the home page's initial HTML       |
| 3D gift box hero (float, ribbon loosens, lid opens)                            | Frontend | ✅     | Browser test with WebGL; screenshots      |
| Fallback to illustrated box (reduced motion, data saver, low memory, no WebGL) | Frontend | ✅     | Browser test (reduced motion)             |
| Canvas removed when the hero is offscreen                                      | Frontend | ✅     | Browser test                              |
| 3D product viewer for Shopify 3D models (GLB)                                  | Frontend | ✅     | Unit test; manual check with a test cube  |
| 3D models uploaded to products                                                 | Owner    | ⏳     | Optional: Shopify Admin > product > Media |

## Phase 6: Customer features

| Task                                               | Role         | Status | Test                                   |
| -------------------------------------------------- | ------------ | ------ | -------------------------------------- |
| Search suggestions as you type (predictive search) | Frontend/API | ✅     | Live query; browser test               |
| Wishlist on this device, prices read from Shopify  | Frontend     | ✅     | Unit tests; browser tests              |
| Account sign-in via Shopify customer accounts      | Frontend     | ✅     | Live link built from shop id           |
| Order tracking via Shopify customer accounts       | Frontend     | ✅     | Live link; browser test                |
| Account link opens the store's sign-in page        | Owner        | ⏳     | Owner clicks "Sign in" once to confirm |
| Reviews app (e.g. Judge.me free plan)              | Owner        | ⏳     | Decide; reviews only from real buyers  |

## Phase 7: AI and content

| Task                                                         | Role     | Status | Test                                    |
| ------------------------------------------------------------ | -------- | ------ | --------------------------------------- |
| Quiz Gift Finder (who, occasion, budget), real Shopify gifts | Frontend | ✅     | Unit tests; browser tests; live queries |
| AI Gift Assistant on Cloudflare Workers AI (free plan)       | Backend  | ✅     | Unit tests with mocks; browser test     |
| AI choice: free models only (owner decision)                 | Owner    | ✅     | Cloudflare account and token added      |
| Live AI test with the owner's Cloudflare account             | QA       | ✅     | Passed 2026-12-02 (about 1.7 s)         |
| Gift Magazine from the Shopify blog "magazine"               | Frontend | ✅     | Live queries; browser test              |
| First magazine stories written in Shopify                    | Owner    | ⏳     | Shopify Admin → Content → Blog posts    |

## Phase 8: Business and international (part 1 merged; owner steps pending)

| Task                                                            | Owner    | Status | Verification                                  |
| --------------------------------------------------------------- | -------- | ------ | --------------------------------------------- |
| "Ship to" country picker (US, UK, Australia, Canada)            | Frontend | ✅     | Unit tests; browser tests (desktop + mobile)  |
| Delivery country passed to the Shopify bag and checkout         | Backend  | ✅     | Typed mutation; live test when store is back  |
| "Charged in US dollars" notes on product and bag pages          | Frontend | ✅     | Shows Shopify's own currency code             |
| Corporate quote request form (opens the shopper's email app)    | Frontend | ✅     | Unit tests; shown once a support email is set |
| Public support email address                                    | Owner    | ✅     | Shown on Contact and Corporate pages          |
| Storefront API access restored (Shopify answered access denied) | Owner    | ⏳     | Shopify Admin → Headless → Storefront API     |
| Payments: PayPal Business India application                     | Owner    | ⏳     | Owner applies in Shopify Settings → Payments  |
| Supplier apps chosen per supplier                               | Owner    | ⏳     | No fabricated integrations                    |

## Phase 9: Quality assurance (in progress)

| Task                                                      | Owner    | Status | Verification                             |
| --------------------------------------------------------- | -------- | ------ | ---------------------------------------- |
| Accessibility scan of every page type (WCAG 2.2 AA)       | QA       | ✅     | `tests/e2e/accessibility.spec.ts`        |
| Internal link check                                       | QA       | ✅     | `tests/e2e/links.spec.ts`                |
| Lighthouse audit of key pages                             | QA       | ✅     | See `docs/QA_REPORT.md`                  |
| Structured data for shop, site search and products        | Frontend | ✅     | Unit tests                               |
| Branded error page when Shopify can't be reached          | Frontend | ✅     | Seen live during the access-denied issue |
| Re-test with real products (bag, checkout, product pages) | QA       | ⏳     | Needs published products                 |

## Phase 10: Launch on Cloudflare (in progress)

| Task                                             | Owner    | Status | Verification                                          |
| ------------------------------------------------ | -------- | ------ | ----------------------------------------------------- |
| Build the site as a Cloudflare Worker (OpenNext) | DevOps   | ✅     | `npm run cf:build`                                    |
| Caching reworked so pages run on Workers         | Backend  | ✅     | 110 browser tests pass against the local Worker       |
| Shopify images resized by Shopify's CDN          | Frontend | ✅     | Unit test                                             |
| Cloudflare cache stores (KV, D1) created         | DevOps   | ⏳     | Needs Cloudflare access (API token or Workers Builds) |
| Staging deploy on `*.workers.dev`                | DevOps   | ⏳     | Same                                                  |
| Shopify webhooks registered to the staging URL   | Owner    | ⏳     | Shopify Admin → Settings → Notifications → Webhooks   |
| cozygifting.com pointed at the site (production) | Owner    | ⏳     | Needs owner approval                                  |
