# Deployment

**Nothing is deployed yet.** Production deployment always needs the owner's explicit approval.

## Workflow

1. Work happens on feature branches; each change is a pull request into `main`.
2. GitHub Actions (`.github/workflows/ci.yml`) runs formatting, lint, type check, unit tests, build and browser tests.
3. Preview deployments (private) are used for review.
4. Production deploys only from `main`, after owner approval.

## Hosting

- Previews: Vercel free plan, for private review only (Vercel's free plan is non-commercial).
- Production: **to be decided** before Phase 10: Vercel Pro ($20/month) or Cloudflare Workers (free tier allows commercial use).
- Domain: cozygifting.com (owned). DNS changes are made at launch with owner approval.

## Rollback

Every deployment is tied to a commit. Rolling back means redeploying the previous production commit from the
hosting dashboard; no data migration is involved while there is no database.
