import type { Metadata } from "next";
import { EmptyState } from "@/components/catalog/empty-state";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = { title: "Your bag", robots: { index: false } };

export default function CartPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader title="Your bag" />
      <Container className="py-12">
        <EmptyState
          title="Your bag is empty"
          action={{ label: "Explore all gifts", href: "/collections/all" }}
        >
          When ordering opens, the gifts you add will appear here.
        </EmptyState>
      </Container>
    </main>
  );
}
