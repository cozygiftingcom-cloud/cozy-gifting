# Changelog

## Unreleased

### Phase 6: Customer features (2026-12-02)

- Search suggestions as you type in the header search: matching searches, collections and gifts from Shopify.
- Wishlist: a heart on product cards and pages saves gifts on the shopper's device; the wishlist page shows
  current prices and stock from Shopify.
- Account and order tracking pages sign shoppers in to Shopify's customer accounts (one-time email code).

### Phase 5: 3D experience (2026-12-02)

- 3D gift box in the homepage hero: it floats, follows the pointer slightly, and as you scroll (or tap it)
  the bow loosens, the lid lifts and a warm light glows from inside.
- The illustrated box shows instead for "reduce motion", data saver, low-memory devices and browsers without
  WebGL; the 3D view loads after the page and pauses when scrolled away.
- Product pages show a "View in 3D" viewer when a product has a 3D model uploaded in Shopify.

### Phase 4: Shopify connection (2026-12-02)

- Site connected to the live Shopify store through the Headless channel; all queries verified against it.
- Working bag: add to bag from product pages, change quantities, remove, subtotal, bag count in the header, and
  hand-off to Shopify's secure checkout.
- Signed webhook endpoint that refreshes products and collections when they change in Shopify.
- Sitemap includes every product published to the storefront.

### Phase 3: Core storefront pages (2026-12-02)

- Collection, occasion and recipient pages with sorting, reading Shopify collections; "arriving soon" state until the store is connected.
- Product page (Shopify data only) with gallery, option picker, live price and availability; layout preview at `/design-system/product`.
- Search page, bag page, Gift Finder, corporate, about, contact, FAQ, track order, magazine, account and wishlist pages with honest "coming soon" states.
- Six policy pages whose text comes from Shopify; nothing is invented.
- Real 404s for unknown slugs (`proxy.ts`); sitemap lists all public pages.
- Browser tests: every menu and footer link opens, no invented prices or policies, option picker, no horizontal scroll.

### Phase 2: Brand and design (2026-12-02)

- Placeholder text logo (owner's logo to follow); Fraunces + Inter confirmed as default fonts.
- Site header with desktop mega menus (Categories, Occasions), mobile menu, search and bag drawers.
- Footer with shop, help, company and policy links; announcement bar.
- Drawer and Modal components on the native `<dialog>` element.
- Homepage design prototype: hero, categories, featured collections, occasions, product layout preview,
  seasonal spotlight, AI Gift Assistant teaser, Luxury Gift Gallery, corporate gifting, brand story,
  honest reviews and newsletter states.
- Friendly not-found page for pages that are not built yet.
- Browser tests for the header, menus, drawers, not-found page and homepage honesty.

### Phase 1: Foundation (2026-12-02)

- Next.js 16, React 19, TypeScript, Tailwind CSS v4 project.
- Design tokens for the approved palette, spacing, radius, shadows, motion and breakpoints; reduced-motion support.
- Shared components: Button, Card, TextField, Badge, Container.
- Internal `/design-system` preview page (not indexed) and a temporary holding homepage.
- Server-only environment validation and Shopify Storefront client (not yet connected).
- Robots (blocks indexing outside production) and sitemap.
- Vitest unit tests, Playwright desktop + mobile browser tests, ESLint, Prettier.
- GitHub Actions CI.
- Project documentation set.
