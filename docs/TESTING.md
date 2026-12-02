# Testing

| Layer         | Tool             | Command                                | Location      |
| ------------- | ---------------- | -------------------------------------- | ------------- |
| Unit          | Vitest           | `npm test`                             | `tests/unit/` |
| Browser       | Playwright       | `npm run test:e2e`                     | `tests/e2e/`  |
| Types         | TypeScript       | `npm run typecheck`                    |               |
| Lint / format | ESLint, Prettier | `npm run lint`, `npm run format:check` |               |

Browser tests run against a production build on two profiles: desktop Chrome and a Pixel 7 phone.
Run `npm run build` first. Browser tests cover the "store not connected" state, as in CI; in the cloud
container, build and test with the Shopify and Cloudflare variables unset (`env -u SHOPIFY_STORE_DOMAIN -u SHOPIFY_STOREFRONT_PRIVATE_TOKEN -u CLOUDFLARE_ACCOUNT_ID -u CLOUDFLARE_AI_TOKEN`
before `npm run build` and `npm run test:e2e`).

The 3D hero tests launch Chromium with a software WebGL renderer (`--use-angle=swiftshader`).

Rules:

- A feature is complete only when it works, is responsive, handles errors, is tested and is documented.
- Never use fabricated data to pass a real integration test. Unit tests mock network calls with clearly fake values.
- Every page test checks for console errors and horizontal scrolling.

## Results log

| Date       | Run                          | Result                                        |
| ---------- | ---------------------------- | --------------------------------------------- |
| 2026-12-02 | Unit (Vitest)                | 12 passed                                     |
| 2026-12-02 | Browser (desktop + mobile)   | 9 passed, 1 skipped (keyboard on mobile)      |
| 2026-12-02 | Lint, typecheck, build       | Clean                                         |
| 2026-12-02 | Phase 2 unit                 | 12 passed                                     |
| 2026-12-02 | Phase 2 browser              | 22 passed, 4 skipped (device-specific)        |
| 2026-12-02 | Phase 2 lint, types, build   | Clean                                         |
| 2026-12-02 | Phase 3 unit                 | 15 passed                                     |
| 2026-12-02 | Phase 3 browser              | 38 passed, 4 skipped (device-specific)        |
| 2026-12-02 | Phase 3 lint, types, build   | Clean                                         |
| 2026-12-02 | Phase 4 unit                 | 20 passed                                     |
| 2026-12-02 | Phase 4 browser              | 38 passed, 4 skipped (device-specific)        |
| 2026-12-02 | Phase 4 live store smoke     | Pages, bag, search, policies: OK              |
| 2026-12-02 | Phase 5 unit                 | 21 passed                                     |
| 2026-12-02 | Phase 5 browser              | 42 passed, 4 skipped (device-specific)        |
| 2026-12-02 | Phase 5 live product query   | 3D model fields accepted by Shopify           |
| 2026-12-02 | Phase 6 unit                 | 26 passed                                     |
| 2026-12-02 | Phase 6 browser              | 50 passed, 4 skipped (device-specific)        |
| 2026-12-02 | Phase 7 unit                 | 42 passed                                     |
| 2026-12-02 | Phase 7 browser              | 60 passed, 4 skipped (device-specific)        |
| 2026-12-02 | Phase 7 live Shopify queries | Finder, magazine and article queries accepted |
| 2026-12-02 | Phase 6 live smoke           | Suggestions, wishlist API, account links: OK  |
