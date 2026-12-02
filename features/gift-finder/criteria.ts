import { occasionListings, recipientListings, type Listing } from "@/lib/collections";

/** Budget bands in the store's checkout currency (USD). */
export const budgets = [
  { slug: "under-25", label: "Under $25", min: 0, max: 25 },
  { slug: "25-50", label: "$25 to $50", min: 25, max: 50 },
  { slug: "50-100", label: "$50 to $100", min: 50, max: 100 },
  { slug: "100-250", label: "$100 to $250", min: 100, max: 250 },
  { slug: "250-plus", label: "$250 and up", min: 250, max: null },
] as const;

export type Budget = (typeof budgets)[number];

export type FinderCriteria = {
  recipient: Listing | null;
  occasion: Listing | null;
  budget: Budget | null;
};

const pick = (value: unknown) => (typeof value === "string" ? value : undefined);

/** Reads ?who=&occasion=&budget= and ignores anything that isn't one of the listed choices. */
export function parseCriteria(params: Record<string, string | string[] | undefined>): FinderCriteria {
  const who = pick(params.who);
  const occasion = pick(params.occasion);
  const budget = pick(params.budget);
  return {
    recipient: recipientListings.find((l) => l.slug === who) ?? null,
    occasion: occasionListings.find((l) => l.slug === occasion) ?? null,
    budget: budgets.find((b) => b.slug === budget) ?? null,
  };
}

export const hasCriteria = (c: FinderCriteria) => Boolean(c.recipient || c.occasion || c.budget);

/** Keeps products present in every list (in the first list's order). */
export function intersectById<T extends { id: string }>(lists: T[][]): T[] {
  if (!lists.length) return [];
  const [first, ...rest] = lists;
  const sets = rest.map((l) => new Set(l.map((p) => p.id)));
  return first.filter((p) => sets.every((s) => s.has(p.id)));
}

/** Shopify Storefront product filter for a budget band. */
export function priceFilter(budget: Budget | null) {
  if (!budget) return [];
  return [{ price: budget.max === null ? { min: budget.min } : { min: budget.min, max: budget.max } }];
}

/** Storefront search syntax for a budget band, used when no collection is chosen. */
export function priceQuery(budget: Budget | null) {
  if (!budget) return "";
  return budget.max === null
    ? `variants.price:>=${budget.min}`
    : `variants.price:>=${budget.min} AND variants.price:<=${budget.max}`;
}
