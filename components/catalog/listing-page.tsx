import Link from "next/link";
import { Suspense } from "react";
import { EmptyState } from "@/components/catalog/empty-state";
import { ProductGrid } from "@/components/catalog/product-card";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import type { Listing } from "@/lib/collections";
import { getCollection, type SortOption } from "@/lib/shopify/catalog";
import { cn } from "@/lib/utils/cn";

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

function parseSort(value: string | string[] | undefined): SortOption {
  return sortOptions.some((o) => o.value === value) ? (value as SortOption) : "featured";
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/** Shared layout for category, occasion and recipient pages. */
export function ListingPage({
  listing,
  eyebrow,
  searchParams,
}: {
  listing: Listing;
  eyebrow: string;
  searchParams: SearchParams;
}) {
  return (
    <main id="main" className="flex-1">
      <PageHeader eyebrow={eyebrow} title={listing.title} intro={listing.intro} />
      <Container className="py-12">
        <Suspense fallback={<GridSkeleton />}>
          <ListingProducts listing={listing} searchParams={searchParams} />
        </Suspense>
      </Container>
    </main>
  );
}

async function ListingProducts({ listing, searchParams }: { listing: Listing; searchParams: SearchParams }) {
  const sort = parseSort((await searchParams).sort);
  const result = await getCollection(listing.shopifyHandle, sort);

  if (result.status === "not-connected") {
    return (
      <EmptyState title="Gifts arriving soon" action={{ label: "Explore the homepage", href: "/" }}>
        We&apos;re carefully choosing the gifts for this collection. Please check back soon.
      </EmptyState>
    );
  }

  const products = result.data?.products ?? [];
  if (products.length === 0) {
    return (
      <EmptyState
        title="Nothing here just yet"
        action={{ label: "Browse all gifts", href: "/collections/all" }}
      >
        This collection is empty at the moment. New gifts are added regularly.
      </EmptyState>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-fg-muted text-sm">
          {products.length} {products.length === 1 ? "gift" : "gifts"}
        </p>
        <nav aria-label="Sort" className="flex flex-wrap gap-2">
          {sortOptions.map((o) => (
            <Link
              key={o.value}
              href={o.value === "featured" ? listing.path : `${listing.path}?sort=${o.value}`}
              aria-current={o.value === sort ? "true" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full border px-4 text-sm",
                o.value === sort
                  ? "border-navy bg-navy text-white-cool"
                  : "border-silver text-navy hover:border-navy",
              )}
            >
              {o.label}
            </Link>
          ))}
        </nav>
      </div>
      <ProductGrid products={products} />
    </div>
  );
}

function GridSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading gifts" className="grid grid-cols-2 gap-6 lg:grid-cols-4">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="bg-silver-30 aspect-[4/5] animate-pulse rounded-lg" />
      ))}
    </div>
  );
}
