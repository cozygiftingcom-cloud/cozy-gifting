import "server-only";
import { cookies, headers } from "next/headers";
import { storefrontFetch } from "@/lib/shopify/client";
import { getCountry } from "@/features/locale/country";
import type { MarketCountry } from "@/lib/brand";
import {
  cartBuyerIdentityUpdateMutation,
  cartCreateMutation,
  cartLinesAddMutation,
  cartLinesRemoveMutation,
  cartLinesUpdateMutation,
  getCartQuery,
} from "@/lib/shopify/cart-queries";
import type { Money, ShopifyImage } from "@/lib/shopify/types";

export const CART_COOKIE = "cg_cart";

export type CartLine = {
  id: string;
  quantity: number;
  cost: { totalAmount: Money };
  merchandise: {
    id: string;
    title: string;
    availableForSale: boolean;
    image: ShopifyImage | null;
    product: { handle: string; title: string; featuredImage: ShopifyImage | null };
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: Money };
  lines: CartLine[];
};

type RawCart = Omit<Cart, "lines"> & { lines: { nodes: CartLine[] } };
type MutationResult = { cart: RawCart | null; userErrors: { field: string[] | null; message: string }[] };

export class CartError extends Error {
  name = "CartError";
}

const flatten = (raw: RawCart): Cart => ({ ...raw, lines: raw.lines.nodes });

/** Shopify asks for the shopper's IP when a private token is used, so its bot protection works per shopper. */
async function buyerHeaders(): Promise<Record<string, string>> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim();
  return ip ? { "Shopify-Storefront-Buyer-IP": ip } : {};
}

async function mutate(key: string, query: string, variables: Record<string, unknown>): Promise<Cart> {
  const data = await storefrontFetch<Record<string, MutationResult>>(query, variables, {
    headers: await buyerHeaders(),
  });
  const result = data[key];
  if (result.userErrors.length) throw new CartError(result.userErrors.map((e) => e.message).join(" "));
  if (!result.cart) throw new CartError("Shopify did not return a cart.");
  return flatten(result.cart);
}

async function cartId() {
  return (await cookies()).get(CART_COOKIE)?.value;
}

async function rememberCart(id: string) {
  (await cookies()).set(CART_COOKIE, id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

/** The shopper's cart, or null if they have none (or it expired in Shopify). */
export async function getCart(): Promise<Cart | null> {
  const id = await cartId();
  if (!id) return null;
  const data = await storefrontFetch<{ cart: RawCart | null }>(
    getCartQuery,
    { id },
    { headers: await buyerHeaders() },
  );
  return data.cart ? flatten(data.cart) : null;
}

export async function addLine(merchandiseId: string, quantity: number): Promise<Cart> {
  const lines = [{ merchandiseId, quantity }];
  const existing = await getCart();
  if (existing) return mutate("cartLinesAdd", cartLinesAddMutation, { cartId: existing.id, lines });
  const cart = await mutate("cartCreate", cartCreateMutation, { lines, country: await getCountry() });
  await rememberCart(cart.id);
  return cart;
}

export async function updateLine(lineId: string, quantity: number): Promise<Cart> {
  const id = await cartId();
  if (!id) throw new CartError("Your bag has expired. Please add the gift again.");
  return quantity > 0
    ? mutate("cartLinesUpdate", cartLinesUpdateMutation, { cartId: id, lines: [{ id: lineId, quantity }] })
    : mutate("cartLinesRemove", cartLinesRemoveMutation, { cartId: id, lineIds: [lineId] });
}

/** Updates the delivery country on the shopper's bag, if they have one. */
export async function setCartCountry(country: MarketCountry): Promise<void> {
  const id = await cartId();
  if (!id) return;
  await mutate("cartBuyerIdentityUpdate", cartBuyerIdentityUpdateMutation, { cartId: id, country });
}
