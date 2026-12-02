"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { ProductGrid } from "@/components/catalog/product-card";
import { buttonStyles } from "@/components/ui/button";
import { wishlist } from "@/features/wishlist/store";
import type { ProductCard } from "@/lib/shopify/types";

type Loaded =
  { key: string; status: "ok"; products: ProductCard[] } | { key: string; status: "not-connected" | "error" };

/** The shopper's saved gifts, with prices and stock read fresh from Shopify. */
export function WishlistView() {
  const ids = useSyncExternalStore(wishlist.subscribe, wishlist.getSnapshot, wishlist.getServerSnapshot);
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const key = ids.join(",");
  const [loaded, setLoaded] = useState<Loaded | null>(null);

  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();
    fetch(`/api/wishlist?ids=${encodeURIComponent(key)}`, { signal: controller.signal })
      .then((res) => res.json() as Promise<{ status: string; data?: ProductCard[] }>)
      .then((body) =>
        setLoaded(
          body.status === "ok" && body.data
            ? { key, status: "ok", products: body.data }
            : { key, status: body.status === "not-connected" ? "not-connected" : "error" },
        ),
      )
      .catch((error: Error) => {
        if (error.name !== "AbortError") setLoaded({ key, status: "error" });
      });
    return () => controller.abort();
  }, [key]);

  if (!hydrated) return <Message>Loading your wishlist…</Message>;
  if (!ids.length) {
    return (
      <Message>
        Nothing saved yet. Tap the heart on any gift to keep it here.
        <Link href="/collections/all" className={buttonStyles({ variant: "secondary" })}>
          Browse gifts
        </Link>
      </Message>
    );
  }
  // Results for an older list are ignored until the current one arrives.
  if (!loaded || loaded.key !== key) return <Message>Loading your wishlist…</Message>;
  if (loaded.status === "not-connected")
    return <Message>Your saved gifts will appear once our catalogue is live.</Message>;
  if (loaded.status === "error")
    return <Message>We couldn&apos;t load your wishlist just now. Please try again.</Message>;

  if (loaded.status !== "ok") return null;
  const visible = loaded.products.filter((p) => ids.includes(p.id));
  const missing = ids.length - loaded.products.length;
  return (
    <div className="flex flex-col gap-8">
      <p className="text-fg-muted text-sm">
        Saved on this device. {visible.length} {visible.length === 1 ? "gift" : "gifts"}.
        {missing > 0
          ? ` ${missing} saved ${missing === 1 ? "gift is" : "gifts are"} no longer available.`
          : ""}
      </p>
      {visible.length ? <ProductGrid products={visible} /> : null}
    </div>
  );
}

function Message({ children }: { children: React.ReactNode }) {
  return (
    <div role="status" className="text-fg-muted flex flex-col items-start gap-4">
      {children}
    </div>
  );
}
