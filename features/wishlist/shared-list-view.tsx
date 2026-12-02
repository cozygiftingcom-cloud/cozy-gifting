"use client";

import Link from "next/link";
import { useState } from "react";
import { ProductGrid } from "@/components/catalog/product-card";
import { buttonStyles } from "@/components/ui/button";
import { decodeSharedList, wishlist } from "@/features/wishlist/store";
import { useProducts } from "@/features/wishlist/use-products";
import { Message } from "@/features/wishlist/wishlist-view";

/** A gift list someone shared by link, with live prices and stock from Shopify. */
export function SharedListView({ items }: { items: string | null }) {
  const ids = decodeSharedList(items);
  const loaded = useProducts(ids);
  const [saved, setSaved] = useState(false);

  if (!ids.length) {
    return (
      <Message>
        This share link doesn&apos;t include any gifts. Ask the sender to share their list again.
        <Link href="/collections/all" className={buttonStyles({ variant: "secondary" })}>
          Browse gifts
        </Link>
      </Message>
    );
  }
  if (!loaded) return <Message>Loading the gift list…</Message>;
  if (loaded.status === "not-connected")
    return <Message>These gifts will appear once our catalogue is live.</Message>;
  if (loaded.status === "error")
    return <Message>We couldn&apos;t load this list just now. Please try again.</Message>;

  if (loaded.status !== "ok") return null;
  const products = loaded.products;
  if (!products.length) return <Message>The gifts on this list are no longer available.</Message>;
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-fg-muted text-sm">
          {products.length} {products.length === 1 ? "gift" : "gifts"} shared with you.
          {ids.length > products.length ? " Some gifts on the original list are no longer available." : ""}
        </p>
        <button
          type="button"
          disabled={saved}
          onClick={() => {
            wishlist.addMany(products.map((p) => p.id));
            setSaved(true);
          }}
          className={buttonStyles({ variant: "secondary", size: "sm" })}
        >
          {saved ? "Saved to your wishlist" : "Save all to my wishlist"}
        </button>
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
