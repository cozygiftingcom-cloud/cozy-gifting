import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { WishlistView } from "@/features/wishlist/wishlist-view";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader title="Your wishlist" intro="Gifts you've saved on this device." />
      <Container className="py-12">
        <WishlistView />
      </Container>
    </main>
  );
}
