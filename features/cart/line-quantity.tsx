"use client";

import { useActionState } from "react";
import { updateCartLine, type CartActionState } from "@/features/cart/actions";

/** − / + and remove controls for one bag line. */
export function LineQuantity({
  lineId,
  quantity,
  title,
}: {
  lineId: string;
  quantity: number;
  title: string;
}) {
  const [state, action, pending] = useActionState<CartActionState, FormData>(updateCartLine, {
    status: "idle",
  });
  const button =
    "grid size-11 place-items-center rounded-full border border-silver text-navy hover:border-navy disabled:opacity-50";

  return (
    <form action={action} className="flex flex-col gap-2" aria-busy={pending}>
      <input type="hidden" name="lineId" value={lineId} />
      <div className="flex items-center gap-2">
        <button
          type="submit"
          name="quantity"
          value={quantity - 1}
          disabled={pending}
          className={button}
          aria-label={`Decrease quantity of ${title}`}
        >
          −
        </button>
        <span className="min-w-8 text-center" aria-label={`Quantity of ${title}`}>
          {quantity}
        </span>
        <button
          type="submit"
          name="quantity"
          value={quantity + 1}
          disabled={pending || quantity >= 20}
          className={button}
          aria-label={`Increase quantity of ${title}`}
        >
          +
        </button>
        <button
          type="submit"
          name="quantity"
          value={0}
          disabled={pending}
          className="text-fg-muted ml-2 min-h-11 text-sm underline-offset-4 hover:underline"
        >
          Remove
        </button>
      </div>
      {state.status === "error" ? (
        <p role="alert" className="text-danger text-sm">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
