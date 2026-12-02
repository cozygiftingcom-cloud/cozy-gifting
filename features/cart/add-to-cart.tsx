"use client";

import Link from "next/link";
import { useActionState } from "react";
import { addToCart, type CartActionState } from "@/features/cart/actions";
import { Button } from "@/components/ui";

/** Adds the chosen variant to the shopper's Shopify cart. */
export function AddToCart({
  variantId,
  available,
  enabled,
}: {
  variantId: string | undefined;
  available: boolean;
  /** False on layout previews, where nothing can really be bought. */
  enabled: boolean;
}) {
  const [state, action, pending] = useActionState<CartActionState, FormData>(addToCart, { status: "idle" });
  const canBuy = enabled && !!variantId && available;

  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="variantId" value={variantId ?? ""} />
      <input type="hidden" name="quantity" value="1" />
      <Button
        type="submit"
        variant="luxe"
        size="lg"
        loading={pending}
        disabled={!canBuy}
        className="w-full sm:w-auto"
      >
        {variantId && !available ? "Sold out" : "Add to bag"}
      </Button>
      <p role="status" aria-live="polite" className="text-sm">
        {state.status === "added" ? (
          <span className="text-success">
            Added to your bag.{" "}
            <Link href="/cart" className="text-blue font-medium underline-offset-4 hover:underline">
              View bag
            </Link>
          </span>
        ) : state.status === "error" ? (
          <span className="text-danger">{state.message}</span>
        ) : !enabled ? (
          <span className="text-fg-muted">Layout preview: this sample can&apos;t be added to the bag.</span>
        ) : null}
      </p>
    </form>
  );
}
