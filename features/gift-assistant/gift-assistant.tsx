"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState } from "react";
import { Price } from "@/components/catalog/price";
import { buttonStyles } from "@/components/ui/button";
import { askGiftAssistant, type AssistantState } from "@/features/gift-assistant/actions";

/** Ask in your own words; get up to four real gifts from the store, each with a short reason. */
export function GiftAssistant() {
  const [state, action, pending] = useActionState<AssistantState, FormData>(askGiftAssistant, {
    status: "idle",
  });

  return (
    <section
      aria-labelledby="assistant-heading"
      className="bg-ivory flex flex-col gap-6 rounded-lg p-6 sm:p-8"
    >
      <div className="flex flex-col gap-2">
        <h2 id="assistant-heading" className="font-display text-navy text-2xl">
          Ask our Gift Assistant
        </h2>
        <p className="text-fg-muted text-sm">
          Describe who it&apos;s for and what they love. Our AI suggests gifts from our boutique only.
        </p>
      </div>
      <form action={action} className="flex flex-col gap-3">
        <label htmlFor="assistant-request" className="sr-only">
          Your gift request
        </label>
        <textarea
          id="assistant-request"
          name="request"
          rows={3}
          minLength={8}
          maxLength={500}
          required
          placeholder="A birthday gift for my sister. She's 25, loves fashion, and my budget is $100."
          className="border-silver bg-bg-elevated rounded-md border p-4"
        />
        <p className="text-fg-muted text-xs">
          Please don&apos;t include names, addresses or other personal details.
        </p>
        <button
          type="submit"
          disabled={pending}
          className={`${buttonStyles({ variant: "primary" })} self-start`}
        >
          {pending ? "Finding gifts…" : "Suggest gifts"}
        </button>
      </form>
      <div aria-live="polite">
        <Answer state={state} />
      </div>
    </section>
  );
}

function Answer({ state }: { state: AssistantState }) {
  switch (state.status) {
    case "idle":
      return null;
    case "invalid":
      return <p className="text-fg-muted text-sm">{state.message}</p>;
    case "unavailable":
      return (
        <p className="text-fg-muted text-sm">
          {state.reason === "catalogue-offline"
            ? "Gift suggestions start once our catalogue is live."
            : state.reason === "busy"
              ? "Our Gift Assistant is resting for now. Use the Gift Finder below; it works just as well."
              : "Our Gift Assistant opens soon. Until then, use the Gift Finder below."}
        </p>
      );
    case "no-match":
      return (
        <p className="text-fg-muted text-sm">
          We don&apos;t have a gift that fits that yet. Try a different budget, or{" "}
          <Link href="/collections/all" className="text-navy underline">
            browse all gifts
          </Link>
          .
        </p>
      );
    case "ok":
      return (
        <ul className="grid gap-4 sm:grid-cols-2">
          {state.suggestions.map(({ product, reason }) => (
            <li key={product.id}>
              <Link
                href={`/products/${product.handle}`}
                className="bg-bg-elevated hover:border-gold flex gap-4 rounded-lg border border-transparent p-3"
              >
                <span className="bg-ivory relative size-20 shrink-0 overflow-hidden rounded">
                  {product.featuredImage ? (
                    <Image
                      src={product.featuredImage.url}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  ) : null}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-navy font-medium">{product.title}</span>
                  <Price
                    min={product.priceRange.minVariantPrice}
                    max={product.priceRange.maxVariantPrice}
                    className="text-fg-muted text-sm"
                  />
                  {reason ? <span className="text-fg text-sm">{reason}</span> : null}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      );
  }
}
