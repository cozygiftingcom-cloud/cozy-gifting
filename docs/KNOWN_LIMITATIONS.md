# Known limitations

| Area           | Limitation                                                                                              | Plan                                                          |
| -------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Payments       | Shopify Payments is not available to India-registered businesses; Stripe India is invite-only.          | PayPal Business India first, Razorpay if approved.            |
| Currency       | Without Shopify Payments, checkout charges one store currency (USD). GBP/AUD/CAD can be displayed only. | Clear messaging on product, cart and checkout pages.          |
| Hosting        | Vercel's free plan does not allow commercial sites.                                                     | Choose Vercel Pro or Cloudflare before launch.                |
| Shopify        | Store not yet connected; the Storefront client is ready but unused.                                     | Phase 4.                                                      |
| Favicon / logo | Text placeholder logo and default favicon until the owner supplies their logo.                          | Swap in `components/brand/logo.tsx`.                          |
| Pages          | Header, footer and homepage link to pages that are built in Phase 3; they show a not-found page.        | Phase 3.                                                      |
| Homepage       | Product grid is a layout preview; reviews and newsletter are inactive until their phases.               | Phases 4 and 9.                                               |
| Kids' products | US products for children need supplier safety certificates (CPSIA).                                     | Certificate required before a kids' product is listed.        |
| Supplier APIs  | Most suppliers integrate through Shopify apps, not open APIs.                                           | Evaluate per supplier in Phase 8; no fabricated integrations. |
