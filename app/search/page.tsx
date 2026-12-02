import type { Metadata } from "next";
import { Suspense } from "react";
import { EmptyState } from "@/components/catalog/empty-state";
import { ProductGrid } from "@/components/catalog/product-card";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { searchProducts } from "@/lib/shopify/catalog";

export const metadata: Metadata = { title: "Search", robots: { index: false } };

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <main id="main" className="flex-1">
      <PageHeader title="Search">
        <Suspense fallback={<SearchForm />}>
          {searchParams.then(({ q }) => (
            <SearchForm query={typeof q === "string" ? q : ""} />
          ))}
        </Suspense>
      </PageHeader>
      <Container className="py-12">
        <Suspense fallback={null}>
          {searchParams.then(({ q }) => (
            <Results query={typeof q === "string" ? q.trim().slice(0, 100) : ""} />
          ))}
        </Suspense>
      </Container>
    </main>
  );
}

function SearchForm({ query = "" }: { query?: string }) {
  return (
    <form action="/search" role="search" className="flex w-full max-w-xl gap-3">
      <label htmlFor="search-page-q" className="sr-only">
        Search gifts
      </label>
      <input
        id="search-page-q"
        name="q"
        type="search"
        defaultValue={query}
        placeholder="Try “anniversary gift for her”"
        className="border-silver bg-bg-elevated h-12 flex-1 rounded-full border px-5"
      />
      <button type="submit" className="bg-navy text-white-cool h-12 rounded-full px-6 font-medium">
        Search
      </button>
    </form>
  );
}

async function Results({ query }: { query: string }) {
  if (!query) return null;
  const result = await searchProducts(query);
  if (result.status === "not-connected") {
    return (
      <EmptyState title="Search opens soon" action={{ label: "Shop by category", href: "/collections/all" }}>
        Search results come from our catalogue, which is being prepared.
      </EmptyState>
    );
  }
  if (result.data.length === 0) {
    return (
      <EmptyState
        title={`No gifts found for “${query}”`}
        action={{ label: "Browse all gifts", href: "/collections/all" }}
      >
        Try a different word, or browse by category.
      </EmptyState>
    );
  }
  return (
    <div className="flex flex-col gap-6">
      <p className="text-fg-muted text-sm" role="status">
        {result.data.length} {result.data.length === 1 ? "result" : "results"} for “{query}”
      </p>
      <ProductGrid products={result.data} />
    </div>
  );
}
