# QA report (Phase 9)

Date: 2026-12-02. Build tested in the "store not connected" state (the Storefront API was answering
"access denied" on this date, and the store has no products yet). Re-run once products are published.

## Results

| Check                                           | Result                                                                                   |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Accessibility (axe, WCAG 2.2 AA), 18 page types | 0 violations on desktop and phone after one fix (badge text contrast)                    |
| Internal links from 8 main pages                | No broken links                                                                          |
| Unit tests                                      | 53 passed                                                                                |
| Browser tests                                   | All passed (desktop Chrome and Pixel 7)                                                  |
| Lighthouse, phone settings, home page           | Performance 74–79, Accessibility 100, Best practices 100                                 |
| Lighthouse, phone settings, other pages         | Performance 90–95, Accessibility 100, Best practices 100                                 |
| Lighthouse SEO                                  | 63 on preview builds only: search engines are deliberately blocked until the live launch |

## Fixed in this phase

- Badge text ("Layout preview") was slightly too faint against its background (4.2:1); now 5.9:1.
- When Shopify could not be reached, a page showed the browser's bare error page. It now shows a branded
  "We couldn't load this page" page with Try again, kept out of search results.
- The 3D hero now waits until the page has loaded and the browser is idle before fetching 3D code.
- Gift Finder: choices made in the split second before the page finished streaming could be reset.
  The placeholder form is now marked busy, and the test waits for the real form.
- Search engines now get structured data: the shop, a site search box, and each product's real
  Shopify price and stock. No ratings or reviews are included, because the shop has none yet.

## Known gaps

- Home page speed on low-end phones: the 3D gift box (three.js, about 240 KB compressed) runs after load
  and costs about 0.7 s of main-thread time in Lighthouse's slow-phone simulation. Option: on phones,
  load 3D only after the shopper taps the box. Owner decision.
- Not yet testable without products: add to bag, checkout hand-off, product pages, structured data on a
  real product, and live search suggestions.
- Real-device checks (iPhone Safari, Android Chrome) should be done on the staging site in Phase 10.
