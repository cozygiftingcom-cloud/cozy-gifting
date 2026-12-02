"use client";

import { useMemo, useState } from "react";
import { Price } from "@/components/catalog/price";
import { AddToCart } from "@/features/cart/add-to-cart";
import { currencyName } from "@/features/locale/countries";
import type { Product } from "@/lib/shopify/types";
import { cn } from "@/lib/utils/cn";

/** Option buttons (e.g. colour, size), live price and availability for the chosen variant. */
export function VariantPicker({
  product,
  purchasable = true,
}: {
  product: Pick<Product, "options" | "variants">;
  purchasable?: boolean;
}) {
  const firstAvailable = product.variants.find((v) => v.availableForSale) ?? product.variants[0];
  const [selected, setSelected] = useState<Record<string, string>>(() =>
    Object.fromEntries(firstAvailable?.selectedOptions.map((o) => [o.name, o.value]) ?? []),
  );

  const variant = useMemo(
    () => product.variants.find((v) => v.selectedOptions.every((o) => selected[o.name] === o.value)),
    [product.variants, selected],
  );

  // Shopify gives single-variant products one "Title" option; it isn't a real choice.
  const choices = product.options.filter((o) => !(o.values.length === 1 && o.name === "Title"));

  return (
    <div className="flex flex-col gap-6">
      {variant ? (
        <div className="flex flex-col gap-1">
          <p className="flex items-baseline gap-3">
            <Price min={variant.price} className="text-navy text-2xl" />
            {variant.compareAtPrice &&
            Number(variant.compareAtPrice.amount) > Number(variant.price.amount) ? (
              <s className="text-fg-muted">
                <Price min={variant.compareAtPrice} />
              </s>
            ) : null}
          </p>
          <p className="text-fg-muted text-sm">Charged in {currencyName(variant.price.currencyCode)}.</p>
        </div>
      ) : (
        <p className="text-fg-muted">This combination isn&apos;t available.</p>
      )}

      {choices.map((option) => (
        <fieldset key={option.name} className="flex flex-col gap-3">
          <legend className="text-navy mb-3 text-sm font-medium">
            {option.name}: <span className="text-fg-muted font-normal">{selected[option.name]}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const active = selected[option.name] === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelected((s) => ({ ...s, [option.name]: value }))}
                  className={cn(
                    "min-h-11 rounded-full border px-4 text-sm",
                    active
                      ? "border-navy bg-navy text-white-cool"
                      : "border-silver text-navy hover:border-navy",
                  )}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      <AddToCart variantId={variant?.id} available={!!variant?.availableForSale} enabled={purchasable} />
    </div>
  );
}
