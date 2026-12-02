# Deployment

**Nothing is deployed yet.** Production deployment always needs the owner's explicit approval.

## Workflow

1. Work happens on feature branches; each change is a pull request into `main`.
2. GitHub Actions (`.github/workflows/ci.yml`) runs formatting, lint, type check, unit tests, build and browser tests.
3. Preview deployments (private) are used for review.
4. Production deploys only from `main`, after owner approval.

## Hosting

- Production and staging: **Cloudflare Workers, free plan** (owner's choice, 2026-12-02; the free plan allows
  commercial use). The site is built with [OpenNext for Cloudflare](https://opennext.js.org/cloudflare).
- Domain: cozygifting.com (owned). DNS changes are made at launch with owner approval.

### Free-plan limits to watch

- 100,000 requests a day across Workers; KV 100,000 reads and 1,000 writes a day; D1 5 million rows read a day.
- Compressed Worker size up to 3 MB on the free plan. Check the size `wrangler deploy` prints after each build.
- If traffic outgrows these, Workers Paid is $5/month. That is a paid change and needs the owner's approval.

### Commands

| Command              | What it does                                                    |
| -------------------- | --------------------------------------------------------------- |
| `npm run cf:build`   | Builds the Worker into `.open-next/`                            |
| `npm run cf:preview` | Builds, then runs the Worker locally at http://localhost:8787   |
| `npm run cf:deploy`  | Builds and deploys to Cloudflare (needs a Cloudflare API token) |

### One-time Cloudflare setup (needs the owner's Cloudflare account)

1. Create the cache stores: `npx wrangler kv namespace create NEXT_INC_CACHE_KV` and
   `npx wrangler d1 create cozy-gifting-tags`. Put the two ids they print into `wrangler.jsonc`
   (replacing `REPLACE_WITH_KV_NAMESPACE_ID` and `REPLACE_WITH_D1_DATABASE_ID`). Ids are not secrets.
2. Set the variables from `docs/ENVIRONMENT_SETUP.md` in Cloudflare → Workers → cozy-gifting → Settings →
   Variables and secrets. Secret values are added as "Secret" there and never committed.
3. Deploy either from GitHub with Workers Builds (Cloudflare dashboard → Workers → Connect to Git; build command
   `npx opennextjs-cloudflare build`, deploy command `npx opennextjs-cloudflare deploy`), or from a machine
   with a Cloudflare API token that can edit Workers Scripts, Workers KV and D1.
4. The first deploy goes to the `*.workers.dev` address as staging. Pointing cozygifting.com at it is a
   production step and waits for the owner's approval.

### Caching on Cloudflare

Shopify reads are cached with Next.js's data cache (`lib/cache.ts`), stored in Workers KV, and refreshed when a
Shopify webhook revalidates their tags (tags are kept in D1). Next.js "Cache Components" are turned off because
they hang on Workers today (OpenNext issues #1464 and #1518). Pages render on each request and read Shopify
data from the cache.

## Rollback

Every deployment is tied to a commit. Rolling back means redeploying the previous production commit from the
hosting dashboard; no data migration is involved while there is no database.
