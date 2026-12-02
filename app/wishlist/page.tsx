import type { Metadata } from "next";
import { ComingSoonPage } from "@/components/layout/coming-soon";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return (
    <ComingSoonPage
      title="Your wishlist"
      intro="Save gifts you love and share gift lists with family and friends."
      status="Wishlists open with customer accounts."
    />
  );
}
