"use client";

import { useState } from "react";
import { buttonStyles } from "@/components/ui/button";
import { encodeSharedList } from "@/features/wishlist/store";

/** Shares the wishlist as a link: the phone's share sheet where available, else copy to clipboard. */
export function ShareList({ ids }: { ids: string[] }) {
  const [status, setStatus] = useState<"idle" | "copied" | "show">("idle");
  const url = `${window.location.origin}/wishlist/shared?items=${encodeSharedList(ids)}`;

  async function share() {
    const data = { title: "My Cozy Gifting wishlist", text: "Gift ideas from my Cozy Gifting wishlist", url };
    try {
      if (navigator.share && navigator.canShare?.(data) !== false) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch (error) {
      // The shopper closed the share sheet: nothing to do. Otherwise show the link to copy by hand.
      if ((error as Error).name !== "AbortError") setStatus("show");
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button type="button" onClick={share} className={buttonStyles({ variant: "secondary", size: "sm" })}>
        Share this list
      </button>
      <p role="status" className="text-fg-muted text-sm">
        {status === "copied" ? "Link copied. Anyone with it can see these gifts." : null}
        {status === "show" ? (
          <>
            Copy this link: <span className="text-navy break-all">{url}</span>
          </>
        ) : null}
      </p>
    </div>
  );
}
