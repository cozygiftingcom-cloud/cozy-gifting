/**
 * Storefront listing pages and the Shopify collection each one reads.
 * Create a collection in Shopify with the matching handle and its products appear here.
 */
import { categories, occasions, recipients, type NavLink } from "@/lib/navigation";

export type Listing = {
  /** URL segment, e.g. "birthday" in /occasions/birthday. */
  slug: string;
  /** Shopify collection handle ("all" lists every product). */
  shopifyHandle: string;
  title: string;
  intro: string;
  path: string;
};

const slugOf = (link: NavLink) => link.href.split("/").pop()!;

export const categoryListings: Listing[] = [
  {
    slug: "all",
    shopifyHandle: "all",
    title: "All gifts",
    intro: "Every gift in the boutique, in one place.",
    path: "/collections/all",
  },
  ...categories.map((c) => ({
    slug: slugOf(c),
    shopifyHandle: slugOf(c),
    title: c.label,
    intro: c.description ?? "",
    path: c.href,
  })),
];

export const occasionListings: Listing[] = occasions.map((o) => ({
  slug: slugOf(o),
  shopifyHandle: `${slugOf(o)}-gifts`,
  title: `${o.label} gifts`,
  intro: "Thoughtful gifts, chosen for the occasion.",
  path: o.href,
}));

export const recipientListings: Listing[] = recipients.map((r) => ({
  slug: slugOf(r),
  shopifyHandle: `gifts-${slugOf(r)}`,
  title: `Gifts ${r.label.toLowerCase()}`,
  intro: "Ideas chosen with them in mind.",
  path: r.href,
}));

export function findListing(list: Listing[], slug: string) {
  return list.find((l) => l.slug === slug);
}

/** Site path for a Shopify collection handle, or null when no listing page reads that collection. */
export function pathForCollection(shopifyHandle: string): string | null {
  const listing = [...categoryListings, ...occasionListings, ...recipientListings].find(
    (l) => l.shopifyHandle === shopifyHandle,
  );
  return listing?.path ?? null;
}
