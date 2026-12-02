# Known limitations

| Area            | Limitation                                                                                              | Plan                                                          |
| --------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Payments        | Shopify Payments is not available to India-registered businesses; Stripe India is invite-only.          | PayPal Business India first, Razorpay if approved.            |
| Currency        | Without Shopify Payments, checkout charges one store currency (USD). GBP/AUD/CAD can be displayed only. | Clear messaging on product, cart and checkout pages.          |
| Hosting         | Vercel's free plan does not allow commercial sites.                                                     | Choose Vercel Pro or Cloudflare before launch.                |
| Shopify         | Store not yet connected; the Storefront client is ready but unused.                                     | Phase 4.                                                      |
| Favicon / logo  | Text placeholder logo and default favicon until the owner supplies their logo.                          | Swap in `components/brand/logo.tsx`.                          |
| Pages           | Catalogue, search, cart, accounts, Gift Finder and policies show "coming soon" until Shopify is linked. | Phases 4 and 6.                                               |
| Shopify queries | GraphQL queries are written but not yet run against a real store.                                       | Verified in Phase 4.                                          |
| Homepage        | Product grid is a layout preview; reviews and newsletter are inactive until their phases.               | Phases 4 and 9.                                               |
| Kids' products  | US products for children need supplier safety certificates (CPSIA).                                     | Certificate required before a kids' product is listed.        |
| Supplier APIs   | Most suppliers integrate through Shopify apps, not open APIs.                                           | Evaluate per supplier in Phase 8; no fabricated integrations. |
