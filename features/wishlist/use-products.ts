"use client";

import { useEffect, useState } from "react";
import type { ProductCard } from "@/lib/shopify/types";

export type Loaded =
  { key: string; status: "ok"; products: ProductCard[] } | { key: string; status: "not-connected" | "error" };

/** Fresh Shopify details for a list of product ids. Results for an older list are ignored. */
export function useProducts(ids: string[]): Loaded | null {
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

  return loaded && loaded.key === key ? loaded : null;
}
