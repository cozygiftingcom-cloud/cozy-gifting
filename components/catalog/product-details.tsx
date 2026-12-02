import Image from "next/image";
import { ProductModel } from "@/components/catalog/product-model";
import { VariantPicker } from "@/components/catalog/variant-picker";
import { WishlistButton } from "@/features/wishlist/wishlist-button";
import type { Product } from "@/lib/shopify/types";

/** Product page body. All content (text, images, prices, stock) comes from Shopify. */
export function ProductDetails({ product, purchasable = true }: { product: Product; purchasable?: boolean }) {
  const images = product.images.length
    ? product.images
    : product.featuredImage
      ? [product.featuredImage]
      : [];
  return (
    <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
      <div className="grid gap-4 sm:grid-cols-2">
        {images.length ? (
          images.map((img, i) => (
            <div
              key={img.url}
              className={`bg-ivory relative aspect-[4/5] overflow-hidden rounded-lg ${i === 0 ? "sm:col-span-2" : ""}`}
            >
              <Image
                src={img.url}
                alt={img.altText ?? product.title}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))
        ) : (
          <div className="bg-ivory aspect-[4/5] rounded-lg sm:col-span-2" aria-hidden="true" />
        )}
        {product.models[0] ? <ProductModel model={product.models[0]} title={product.title} /> : null}
      </div>
      <div className="flex flex-col gap-6 lg:sticky lg:top-8 lg:self-start">
        <div className="flex flex-col gap-2">
          {product.vendor ? (
            <p className="text-gold-text text-xs font-medium tracking-[0.2em] uppercase">{product.vendor}</p>
          ) : null}
          <h1 className="font-display text-navy text-3xl leading-tight sm:text-4xl">{product.title}</h1>
        </div>
        <VariantPicker product={product} purchasable={purchasable} />
        {purchasable ? (
          <WishlistButton productId={product.id} title={product.title} withLabel className="self-start" />
        ) : null}
        {product.descriptionHtml ? (
          <div
            className="prose-cg border-border text-fg flex flex-col gap-3 border-t pt-6"
            // Description HTML is written by the store owner in Shopify Admin.
            dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
          />
        ) : null}
      </div>
    </div>
  );
}
