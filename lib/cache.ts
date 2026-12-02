import { unstable_cache } from "next/cache";

const lifetimes = { minutes: 60, hours: 60 * 60, days: 60 * 60 * 24 } as const;

/**
 * Caches a Shopify read across requests, refreshed after `life` or when one of its tags is
 * revalidated (Shopify webhooks). Uses Next.js's data cache, which Cloudflare (OpenNext) supports.
 */
export function cached<F extends (...args: never[]) => Promise<unknown>>(
  name: string,
  life: keyof typeof lifetimes,
  read: F,
  tags: (...args: Parameters<F>) => string[],
): F {
  const run = (...args: Parameters<F>) =>
    unstable_cache(() => read(...args), [name, JSON.stringify(args)], {
      revalidate: lifetimes[life],
      tags: tags(...args),
    })();
  return run as F;
}
