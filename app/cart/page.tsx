import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { CartView } from "@/features/cart/cart-view";

export const metadata: Metadata = { title: "Your bag", robots: { index: false } };

export default function CartPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader title="Your bag" />
      <Container className="py-12">
        <Suspense fallback={<div aria-busy="true" className="bg-silver-30 h-40 animate-pulse rounded-lg" />}>
          <CartView />
        </Suspense>
      </Container>
    </main>
  );
}
