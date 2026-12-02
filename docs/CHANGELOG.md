# Changelog

## Unreleased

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
