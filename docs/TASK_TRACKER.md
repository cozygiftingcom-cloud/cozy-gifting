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

## Next: Phase 4 (Shopify)

Needs a Shopify store on the Basic plan and Headless app keys. Then: real products, cart and checkout hand-off,
webhook revalidation.
