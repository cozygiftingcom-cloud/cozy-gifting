import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { SharedListView } from "@/features/wishlist/shared-list-view";

export const metadata: Metadata = { title: "Shared gift list", robots: { index: false } };

export default function SharedListPage({ searchParams }: PageProps<"/wishlist/shared">) {
  return (
    <main id="main" className="flex-1">
      <PageHeader title="A gift list for you" intro="Someone shared these gift ideas from Cozy Gifting." />
      <Container className="py-12">
        <Suspense fallback={<p className="text-fg-muted">Loading the gift list…</p>}>
          {searchParams.then((params) => (
            <SharedListView items={typeof params.items === "string" ? params.items : null} />
          ))}
        </Suspense>
      </Container>
    </main>
  );
}
