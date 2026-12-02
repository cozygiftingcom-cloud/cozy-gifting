# Changelog

## Unreleased

### Phase 10: Launch on Cloudflare (in progress)

- The site now builds and runs on Cloudflare Workers (free plan) with OpenNext. All browser tests pass
  against a local Worker.
- Shopify data caching switched to a method that Cloudflare supports; catalogue changes still refresh through
  Shopify webhooks.
- Product photos are resized by Shopify's own image CDN, so no paid image service is needed.

### Remaining features (in progress)

- Seasonal homepage: the spotlight follows the gifting calendar (Valentine's Day, Halloween, Christmas, New Year)
  and shows seasonal gifts in between.
- Shareable gift lists: "Share this list" on the wishlist sends a link; the person who opens it sees the gifts
  with live prices and can save them all to their own wishlist.
- Newsletter: sign-ups are saved in Shopify as subscribed customers (tag "newsletter"), ready for Shopify Email.
  Turns on when the owner adds an Admin API token with only the write_customers permission.

### Phase 9: Quality assurance (in progress)

- Accessibility scan of every page type and an internal link check now run with the browser tests.
- Search engines get structured data for the shop, site search and products (real Shopify prices and stock).
- A branded "We couldn't load this page" page replaces the bare error page when Shopify can't be reached.
- The 3D hero loads after the page is idle, and on phones only when tapped; badge contrast fixed. Details in docs/QA_REPORT.md.

### Phase 8: Business and international (in progress)

- "Ship to" picker in the header and mobile menu (United States, United Kingdom, Australia, Canada). The choice
  is remembered and passed to Shopify, so checkout opens with that country selected.
- Product and bag pages say which currency the shopper is charged in, straight from Shopify.
- Corporate gifting: a quote request form that opens the shopper's email app with the enquiry filled in. It
  goes to the support inbox, which the Contact page now shows too.

### Phase 7: AI and content (2026-12-02)

- Gift Finder: choose who it's for, the occasion and a budget; results are real, in-stock Shopify gifts and the
  URL can be shared.
- AI Gift Assistant: describe the person in your own words and get up to four gifts from the store, each with a
  short reason. Runs on Cloudflare Workers AI's free plan; when the daily allowance is used up it points to the
  Gift Finder.
- Gift Magazine: stories written in Shopify (blog "magazine") appear at /magazine, with their own pages and
  sitemap entries.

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
