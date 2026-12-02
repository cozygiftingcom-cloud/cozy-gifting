/** Storefront data shapes used by pages. A subset of Shopify's Storefront API types. */

export type Money = { amount: string; currencyCode: string };

export type ShopifyImage = {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  compareAtPrice: Money | null;
  selectedOptions: { name: string; value: string }[];
};

export type ProductCard = {
  id: string;
  handle: string;
  title: string;
  availableForSale: boolean;
  featuredImage: ShopifyImage | null;
  priceRange: { minVariantPrice: Money; maxVariantPrice: Money };
};

/** A 3D model uploaded to the product in Shopify Admin (Products > Media). */
export type ProductModel = {
  /** GLB file on Shopify's CDN. */
  url: string;
  alt: string | null;
  previewImage: ShopifyImage | null;
};

export type Product = ProductCard & {
  descriptionHtml: string;
  vendor: string;
  productType: string;
  tags: string[];
  images: ShopifyImage[];
  models: ProductModel[];
  options: { name: string; values: string[] }[];
  variants: ProductVariant[];
  seo: { title: string | null; description: string | null };
};

export type Collection = {
  handle: string;
  title: string;
  description: string;
  products: ProductCard[];
};

export type Policy = { title: string; body: string };

/**
 * Every catalogue read says whether Shopify answered. "not-connected" means the store
 * isn't linked yet, so pages show an honest empty state instead of invented products.
 */
export type CatalogResult<T> = { status: "ok"; data: T } | { status: "not-connected" };

/** Search-as-you-type results. Collections are only those with a page on this site. */
export type SearchSuggestions = {
  queries: string[];
  products: ProductCard[];
  collections: { title: string; path: string }[];
};

/** A Gift Magazine story, written by the owner in Shopify Admin > Content > Blog posts. */
export type ArticleSummary = {
  handle: string;
  title: string;
  excerpt: string | null;
  publishedAt: string;
  image: ShopifyImage | null;
};

export type Article = ArticleSummary & {
  contentHtml: string;
  authorV2: { name: string } | null;
  seo: { title: string | null; description: string | null } | null;
};
