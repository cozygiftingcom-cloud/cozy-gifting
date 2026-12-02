# Cozy Gifting

_Where Every Gift Becomes Extraordinary._

Headless storefront for **cozygifting.com**, an international luxury gifting shop for the USA, UK, Australia and Canada.
Shopify is the commerce backend (products, stock, orders, customers, checkout); this Next.js app is the storefront.

**Status:** Phase 1 (foundation) of 10. See [`docs/TASK_TRACKER.md`](docs/TASK_TRACKER.md).

## Quick start

Requires Node.js 22 or newer.

```bash
npm ci
cp .env.example .env.local   # fill in values; never commit this file
npm run dev                   # http://localhost:3000
```

| Page             | What it is                                                     |
| ---------------- | -------------------------------------------------------------- |
| `/`              | Temporary holding page until the real homepage (Phase 3)       |
| `/design-system` | Internal preview of colours, type and components (not indexed) |

## Scripts

| Command             | Does                                         |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Local development server                     |
| `npm run build`     | Production build                             |
| `npm run lint`      | ESLint                                       |
| `npm run typecheck` | TypeScript check                             |
| `npm test`          | Unit tests (Vitest)                          |
| `npm run test:e2e`  | Browser tests, desktop + mobile (Playwright) |
| `npm run format`    | Prettier                                     |

## Project documents

[Plan](docs/PROJECT_PLAN.md) · [Architecture](docs/ARCHITECTURE.md) · [Design system](docs/DESIGN_SYSTEM.md) ·
[API integrations](docs/API_INTEGRATIONS.md) · [Environment setup](docs/ENVIRONMENT_SETUP.md) ·
[Testing](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT.md) · [Changelog](docs/CHANGELOG.md) ·
[Known limitations](docs/KNOWN_LIMITATIONS.md) · [Task tracker](docs/TASK_TRACKER.md)

## Repository layout

```
app/          routes, layouts and server routes (Next.js App Router)
components/   shared UI (ui/) and layout pieces (layout/)
features/     one folder per feature (cart, product, gift-finder, ...)
lib/          Shopify client, env validation, money, brand, utilities
public/       images, 3D models, fonts
styles/       design tokens
tests/        unit/ (Vitest) and e2e/ (Playwright)
docs/         project documentation
```
