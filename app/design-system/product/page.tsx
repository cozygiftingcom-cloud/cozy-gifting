import type { Metadata } from "next";
import { ProductDetails } from "@/components/catalog/product-details";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui";
import type { Product } from "@/lib/shopify/types";

export const metadata: Metadata = { title: "Product page layout", robots: { index: false, follow: false } };

const usd = (amount: string) => ({ amount, currencyCode: "USD" });

/**
 * Design specimen only: an obviously fictional product so the product page layout can be reviewed
 * before Shopify is connected. Never linked from the shop and never indexed.
 */
const specimen: Product = {
  id: "specimen",
  handle: "specimen",
  title: "Sample product name",
  vendor: "Sample brand",
  productType: "",
  tags: [],
  availableForSale: true,
  featuredImage: null,
  images: [],
  models: [],
  priceRange: { minVariantPrice: usd("0"), maxVariantPrice: usd("0") },
  seo: { title: null, description: null },
  descriptionHtml:
    "<p>This is placeholder text showing where the product description written in Shopify appears.</p><ul><li>Feature one</li><li>Feature two</li></ul>",
  options: [
    { name: "Colour", values: ["Option A", "Option B"] },
    { name: "Size", values: ["Small", "Large"] },
  ],
  variants: ["Option A", "Option B"].flatMap((colour) =>
    ["Small", "Large"].map((size) => ({
      id: `${colour}-${size}`,
      title: `${colour} / ${size}`,
      availableForSale: !(colour === "Option B" && size === "Large"),
      price: usd("0"),
      compareAtPrice: null,
      selectedOptions: [
        { name: "Colour", value: colour },
        { name: "Size", value: size },
      ],
    })),
  ),
};

export default function ProductSpecimenPage() {
  return (
    <main id="main" className="flex-1 py-10 sm:py-16">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col items-start gap-2">
          <Badge tone="accent">Layout preview</Badge>
          <p className="text-fg-muted text-sm">
            A sample, not a real product. Real product pages show names, photos, prices and stock from
            Shopify.
          </p>
        </div>
        <ProductDetails product={specimen} purchasable={false} />
      </Container>
    </main>
  );
}
