# Design system

Tokens live in [`styles/tokens.css`](../styles/tokens.css) and are exposed to Tailwind in `app/globals.css`.
Preview: `/design-system` (not indexed).

## Colour (approved)

| Name           | Hex       | Tailwind     | Use                                  |
| -------------- | --------- | ------------ | ------------------------------------ |
| Cool White     | `#F5F7FA` | `white-cool` | Page background                      |
| Graphite Navy  | `#101C2D` | `navy`       | Text, primary buttons, dark sections |
| Electric Blue  | `#246BCE` | `blue`       | Links, focus rings, accents          |
| Silver         | `#AAB5C4` | `silver`     | Borders, quiet details               |
| Champagne Gold | `#C9A66B` | `gold`       | Luxury details, luxe buttons         |
| Warm Ivory     | `#F4EFE5` | `ivory`      | Warm sections, gallery backgrounds   |

Accessibility: gold is too light for small text on light backgrounds (2.96:1). Use `gold-text` (`#856630`, 4.65:1
on ivory) for small gold text. Navy on gold is 7.46:1, so luxe buttons use navy text.

## Typography

- Display: **Fraunces** (soft, retro-leaning serif) for the Modern Groovy Luxury voice. `font-display`.
- Body and navigation: **Inter**. `font-sans` (default).
- Chosen as the default in Phase 2 (pairing 1). The alternatives are previewed at `/design-system/brand`;
  switching is a one-file change in `lib/fonts.ts`.

## Logo

Placeholder text wordmark ("Cozy _Gifting_") until the owner supplies their own logo. The logo is rendered only
by `components/brand/logo.tsx`, so swapping it in changes the header and footer together. Supply light and dark
versions, plus a square icon for the favicon.

## Spacing, radius, shadow, motion

- Spacing: 4px base (`--cg-space-1` … `--cg-space-24`); container max 80rem with fluid gutters.
- Radius: sm 6px, md 12px, lg 20px, pill.
- Shadows: soft gallery lighting, `shadow-sm|md|lg`.
- Motion: `ease-luxe` easing; durations 150/250/500ms, all set to 0 when the visitor prefers reduced motion.

## Breakpoints

Phone < 640px · tablet 640–1023px · desktop ≥ 1024px · wide ≥ 1440px. Mobile layouts are designed separately,
not shrunk from desktop.

## Components (Phase 1)

| Component   | File                              | Notes                                                    |
| ----------- | --------------------------------- | -------------------------------------------------------- |
| `Button`    | `components/ui/button.tsx`        | primary, luxe, secondary, ghost; sm/md/lg; loading state |
| `Card`      | `components/ui/card.tsx`          | elevated, warm, inverse                                  |
| `TextField` | `components/ui/text-field.tsx`    | label, hint and error linked for screen readers          |
| `Badge`     | `components/ui/badge.tsx`         | never used for fabricated claims                         |
| `Container` | `components/layout/container.tsx` | centred page width with gutters                          |

## Components (Phase 2)

| Component         | File                                     | Notes                                                       |
| ----------------- | ---------------------------------------- | ----------------------------------------------------------- |
| `buttonStyles()`  | `components/ui/button.tsx`               | button look for links                                       |
| `Drawer`, `Modal` | `components/ui/drawer.tsx`, `modal.tsx`  | native `<dialog>`: focus trap, Escape, backdrop click       |
| `SiteHeader`      | `components/layout/site-header.tsx`      | mega menus (desktop), menu/search/bag drawers               |
| `MegaMenu`        | `components/layout/mega-menu.tsx`        | click, keyboard or hover; Escape and click-outside close it |
| `SiteFooter`      | `components/layout/site-footer.tsx`      | link groups incl. all policy pages                          |
| `AnnouncementBar` | `components/layout/announcement-bar.tsx` | factual messages only                                       |
| Homepage sections | `app/page.tsx`, `components/home/`       | editorial copy in `lib/home-content.ts`                     |

## Components (Phase 3)

| Component                         | File                                  | Notes                                            |
| --------------------------------- | ------------------------------------- | ------------------------------------------------ |
| `PageHeader`                      | `components/layout/page-header.tsx`   | ivory title band for listing and content pages   |
| `ComingSoonPage`                  | `components/layout/coming-soon.tsx`   | real page whose feature opens in a later phase   |
| `EmptyState`                      | `components/catalog/empty-state.tsx`  | honest "nothing yet" message with a next step    |
| `ProductCard`, `ProductGrid`      | `components/catalog/product-card.tsx` | Shopify image, title, price, sold-out badge      |
| `ListingPage`                     | `components/catalog/listing-page.tsx` | collection/occasion/recipient pages with sorting |
| `ProductDetails`, `VariantPicker` | `components/catalog/`                 | gallery, options, live price and availability    |

Product page layout preview (fictional sample, not indexed): `/design-system/product`.

## 3D (Phase 5)

| Component          | File                                      | Notes                                                                             |
| ------------------ | ----------------------------------------- | --------------------------------------------------------------------------------- |
| `HeroGift`         | `components/home/hero-gift.tsx`           | picks 3D or the illustrated box; scroll or tap opens the gift                     |
| `GiftBoxScene`     | `components/three/gift-box-scene.tsx`     | procedural box (no model download): navy box, champagne ribbon, warm interior     |
| `ProductModel`     | `components/catalog/product-model.tsx`    | "View in 3D" panel; loads nothing until pressed; friendly error and no-WebGL text |
| `ModelViewerScene` | `components/three/model-viewer-scene.tsx` | GLB from Shopify, auto-fit, drag to turn, pinch to zoom, slow spin until touched  |

Motion rules: the 3D hero never shows for "reduce motion", data saver, very low-memory devices or browsers
without WebGL; phones and 4-core devices get fewer sparkles and a lower pixel ratio. The canvas is
decorative (`aria-hidden`); the product viewer has an accessible label from the model's alt text.

Honest states: product grid is a labelled layout preview, reviews show "no reviews yet", newsletter and currency
selector are disabled until their phases, and unbuilt pages show a friendly not-found page.
