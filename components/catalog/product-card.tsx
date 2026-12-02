import Image from "next/image";
import Link from "next/link";
import { Price } from "@/components/catalog/price";
import { Badge } from "@/components/ui";
import { WishlistButton } from "@/features/wishlist/wishlist-button";
import type { ProductCard as ProductCardData } from "@/lib/shopify/types";

export function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <div className="relative">
      <ProductCardLink product={product} />
      <WishlistButton productId={product.id} title={product.title} className="absolute top-3 right-3" />
    </div>
  );
}

function ProductCardLink({ product }: { product: ProductCardData }) {
  return (
    <Link href={`/products/${product.handle}`} className="group flex flex-col gap-3">
      <div className="bg-ivory relative aspect-[4/5] overflow-hidden rounded-lg">
        {product.featuredImage ? (
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : null}
        {!product.availableForSale ? <Badge className="absolute top-3 left-3">Sold out</Badge> : null}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-navy group-hover:text-blue font-medium">{product.title}</h3>
        <Price
          min={product.priceRange.minVariantPrice}
          max={product.priceRange.maxVariantPrice}
          className="text-fg-muted text-sm"
        />
      </div>
    </Link>
  );
}

export function ProductGrid({ products }: { products: ProductCardData[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
      {products.map((p) => (
        <li key={p.id}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
