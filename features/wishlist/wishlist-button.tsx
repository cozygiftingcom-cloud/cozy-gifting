"use client";

import { useSyncExternalStore } from "react";
import { HeartIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils/cn";
import { wishlist } from "@/features/wishlist/store";

/** Heart toggle that saves a product to the wishlist on this device. */
export function WishlistButton({
  productId,
  title,
  className,
  withLabel = false,
}: {
  productId: string;
  title: string;
  className?: string;
  withLabel?: boolean;
}) {
  const ids = useSyncExternalStore(wishlist.subscribe, wishlist.getSnapshot, wishlist.getServerSnapshot);
  const saved = ids.includes(productId);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={
        withLabel ? undefined : saved ? `Remove ${title} from wishlist` : `Save ${title} to wishlist`
      }
      onClick={(e) => {
        // On product cards the button sits inside a link.
        e.preventDefault();
        e.stopPropagation();
        wishlist.toggle(productId);
      }}
      className={cn(
        "text-navy inline-flex items-center gap-2 rounded-full transition-colors",
        withLabel
          ? "border-navy h-11 border px-5 text-sm font-medium"
          : "bg-white-cool/90 grid size-10 place-items-center",
        className,
      )}
    >
      <HeartIcon className={cn("size-5", saved && "fill-gold text-gold-strong")} />
      {withLabel ? (saved ? "Saved to wishlist" : "Save to wishlist") : null}
    </button>
  );
}
