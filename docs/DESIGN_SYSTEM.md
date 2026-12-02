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

## Typography (provisional until Phase 2 approval)

- Display: **Fraunces** (soft, retro-leaning serif) for the Modern Groovy Luxury voice. `font-display`.
- Body and navigation: **Inter**. `font-sans` (default).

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

Navigation, modals and the logo suite are built in Phase 2.
