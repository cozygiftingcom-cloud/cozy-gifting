import "server-only";
import { cached } from "@/lib/cache";
import { ShopifyNotConfiguredError, storefrontFetch } from "@/lib/shopify/client";
import {
  allProductsQuery,
  collectionQuery,
  pageQuery,
  articleQuery,
  finderAllQuery,
  magazineQuery,
  finderCollectionQuery,
  predictiveSearchQuery,
  productsByIdQuery,
  shopIdQuery,
  productQuery,
  searchQuery,
  shopPoliciesQuery,
} from "@/lib/shopify/queries";
import type {
  Article,
  ArticleSummary,
  CatalogResult,
  Collection,
  Policy,
  Product,
  ProductCard,
  SearchSuggestions,
  ShopifyImage,
} from "@/lib/shopify/types";
import { pathForCollection } from "@/lib/collections";
import { intersectById } from "@/features/gift-finder/criteria";

export type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

const collectionSort: Record<SortOption, { sortKey: string; reverse: boolean }> = {
  featured: { sortKey: "COLLECTION_DEFAULT", reverse: false },
  newest: { sortKey: "CREATED", reverse: true },
  "price-asc": { sortKey: "PRICE", reverse: false },
  "price-desc": { sortKey: "PRICE", reverse: true },
};

const productSort: Record<SortOption, { sortKey: string; reverse: boolean }> = {
  featured: { sortKey: "BEST_SELLING", reverse: false },
  newest: { sortKey: "CREATED_AT", reverse: true },
  "price-asc": { sortKey: "PRICE", reverse: false },
  "price-desc": { sortKey: "PRICE", reverse: true },
};

/** Runs a catalogue read, turning "Shopify isn't linked yet" into a status instead of an error. */
export async function fromShopify<T>(read: () => Promise<T>): Promise<CatalogResult<T>> {
  try {
    return { status: "ok", data: await read() };
  } catch (error) {
    if (error instanceof ShopifyNotConfiguredError) return { status: "not-connected" };
    throw error;
  }
}

/** Products in a Shopify collection, or every product for the special handle "all". */
export const getCollection = cached(
  "getCollection",
  "hours",
  async function getCollection(
    handle: string,
    sort: SortOption = "featured",
  ): Promise<CatalogResult<Collection | null>> {
    return fromShopify(async () => {
      if (handle === "all") {
        const data = await storefrontFetch<{ products: { nodes: ProductCard[] } }>(allProductsQuery, {
          first: 100,
          ...productSort[sort],
        });
        return { handle: "all", title: "All gifts", description: "", products: data.products.nodes };
      }
      const data = await storefrontFetch<{
        collection: (Omit<Collection, "products"> & { products: { nodes: ProductCard[] } }) | null;
      }>(collectionQuery, { handle, first: 100, ...collectionSort[sort] });
      if (!data.collection) return null;
      return { ...data.collection, products: data.collection.products.nodes };
    });
  },
  (handle: string) => ["products", `collection:${handle}`],
);

type RawModelSource = { url: string; mimeType: string };
type RawMedia = {
  alt?: string | null;
  sources?: RawModelSource[];
  previewImage?: ShopifyImage | null;
};

type RawProduct = Omit<Product, "images" | "models" | "options" | "variants"> & {
  images: { nodes: ShopifyImage[] };
  /** Optional so older cached payloads without media still normalise. */
  media?: { nodes: RawMedia[] };
  options: { name: string; optionValues: { name: string }[] }[];
  variants: { nodes: Product["variants"] };
};

export function normaliseProduct(raw: RawProduct): Product {
  return {
    ...raw,
    images: raw.images.nodes,
    models: (raw.media?.nodes ?? []).flatMap((m) => {
      // Only binary glTF: it's one file and three.js loads it directly.
      const glb = m.sources?.find((src) => src.mimeType === "model/gltf-binary");
      return glb ? [{ url: glb.url, alt: m.alt ?? null, previewImage: m.previewImage ?? null }] : [];
    }),
    options: raw.options.map((o) => ({ name: o.name, values: o.optionValues.map((v) => v.name) })),
    variants: raw.variants.nodes,
  };
}

export const getProduct = cached(
  "getProduct",
  "hours",
  async function getProduct(handle: string): Promise<CatalogResult<Product | null>> {
    return fromShopify(async () => {
      const data = await storefrontFetch<{ product: RawProduct | null }>(productQuery, { handle });
      return data.product ? normaliseProduct(data.product) : null;
    });
  },
  (handle: string) => ["products", `product:${handle}`],
);

export const searchProducts = cached(
  "searchProducts",
  "minutes",
  async function searchProducts(query: string): Promise<CatalogResult<ProductCard[]>> {
    return fromShopify(async () => {
      const data = await storefrontFetch<{ search: { nodes: (ProductCard | Record<string, never>)[] } }>(
        searchQuery,
        { query, first: 48 },
      );
      return data.search.nodes.filter((n): n is ProductCard => "handle" in n);
    });
  },
  () => ["products"],
);

export const getSearchSuggestions = cached(
  "getSearchSuggestions",
  "minutes",
  async function getSearchSuggestions(query: string): Promise<CatalogResult<SearchSuggestions>> {
    return fromShopify(async () => {
      const data = await storefrontFetch<{
        predictiveSearch: {
          queries: { text: string }[];
          products: ProductCard[];
          collections: { handle: string; title: string }[];
        } | null;
      }>(predictiveSearchQuery, { query, limit: 6 });
      const result = data.predictiveSearch;
      return {
        queries: (result?.queries ?? []).map((q) => q.text).slice(0, 4),
        products: (result?.products ?? []).slice(0, 6),
        collections: (result?.collections ?? []).flatMap((c) => {
          const path = pathForCollection(c.handle);
          return path ? [{ title: c.title, path }] : [];
        }),
      };
    });
  },
  () => ["products"],
);

/** Current Shopify data for saved products, in the order given. Missing products are dropped. */
export const getProductsById = cached(
  "getProductsById",
  "minutes",
  async function getProductsById(ids: string[]): Promise<CatalogResult<ProductCard[]>> {
    return fromShopify(async () => {
      if (!ids.length) return [];
      const data = await storefrontFetch<{ nodes: (ProductCard | Record<string, never> | null)[] }>(
        productsByIdQuery,
        { ids },
      );
      return data.nodes.filter((n): n is ProductCard => !!n && "handle" in n);
    });
  },
  () => ["products"],
);

/**
 * Shopify's hosted customer accounts (sign-in by emailed code, orders, tracking, addresses).
 * Shopify serves them at shopify.com/<shop id>/account until a custom account domain is set up.
 */
export const getCustomerAccountUrl = cached(
  "getCustomerAccountUrl",
  "days",
  async function getCustomerAccountUrl(): Promise<CatalogResult<string>> {
    return fromShopify(async () => {
      const data = await storefrontFetch<{ shop: { id: string } }>(shopIdQuery, {});
      const id = data.shop.id.split("/").pop();
      if (!id || !/^\d+$/.test(id)) throw new Error("Unexpected shop id from Shopify");
      return `https://shopify.com/${id}/account`;
    });
  },
  () => ["shop"],
);

/**
 * Gift Finder results: products in every chosen collection (recipient, occasion) and price band.
 * Only real, available products; nothing is ranked or described by the site itself.
 */
export const findGifts = cached(
  "findGifts",
  "hours",
  async function findGifts(
    handles: string[],
    filters: { price: { min: number; max?: number } }[],
    query: string,
  ): Promise<CatalogResult<ProductCard[]>> {
    return fromShopify(async () => {
      const lists = handles.length
        ? await Promise.all(
            handles.map(async (handle) => {
              const data = await storefrontFetch<{
                collection: { products: { nodes: ProductCard[] } } | null;
              }>(finderCollectionQuery, { handle, filters });
              return data.collection?.products.nodes ?? [];
            }),
          )
        : [
            (
              await storefrontFetch<{ products: { nodes: ProductCard[] } }>(finderAllQuery, {
                query: query || null,
              })
            ).products.nodes,
          ];
      return intersectById(lists).filter((p) => p.availableForSale);
    });
  },
  (handles: string[]) => ["products", ...handles.map((h) => `collection:${h}`)],
);

export const getMagazineArticles = cached(
  "getMagazineArticles",
  "hours",
  async function getMagazineArticles(): Promise<CatalogResult<ArticleSummary[]>> {
    return fromShopify(async () => {
      const data = await storefrontFetch<{ blog: { articles: { nodes: ArticleSummary[] } } | null }>(
        magazineQuery,
      );
      return data.blog?.articles.nodes ?? [];
    });
  },
  () => ["magazine"],
);

export const getArticle = cached(
  "getArticle",
  "hours",
  async function getArticle(handle: string): Promise<CatalogResult<Article | null>> {
    return fromShopify(async () => {
      const data = await storefrontFetch<{ blog: { articleByHandle: Article | null } | null }>(articleQuery, {
        handle,
      });
      return data.blog?.articleByHandle ?? null;
    });
  },
  (handle: string) => ["magazine", `article:${handle}`],
);

export type PolicySlug = "privacy" | "terms" | "shipping" | "returns" | "cancellation" | "cookies";

const builtInPolicy: Partial<Record<PolicySlug, string>> = {
  privacy: "privacyPolicy",
  terms: "termsOfService",
  shipping: "shippingPolicy",
  returns: "refundPolicy",
};

/** A policy written in Shopify. Never generated here: legal text must come from the owner. */
export const getPolicy = cached(
  "getPolicy",
  "hours",
  async function getPolicy(slug: PolicySlug): Promise<CatalogResult<Policy | null>> {
    return fromShopify(async () => {
      const field = builtInPolicy[slug];
      if (field) {
        const data = await storefrontFetch<{ shop: Record<string, Policy | null> }>(shopPoliciesQuery);
        return data.shop[field] ?? null;
      }
      const data = await storefrontFetch<{ page: Policy | null }>(pageQuery, { handle: `${slug}-policy` });
      return data.page;
    });
  },
  () => ["policies"],
);
