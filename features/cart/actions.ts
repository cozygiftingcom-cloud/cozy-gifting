"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { addLine, CartError, updateLine } from "@/lib/shopify/cart";
import { ShopifyNotConfiguredError } from "@/lib/shopify/client";

export type CartActionState = { status: "idle" | "added" | "error"; message?: string };

const gid = (type: string) => z.string().startsWith(`gid://shopify/${type}/`).max(200);

const addSchema = z.object({
  variantId: gid("ProductVariant"),
  quantity: z.coerce.number().int().min(1).max(20),
});
const updateSchema = z.object({ lineId: gid("CartLine"), quantity: z.coerce.number().int().min(0).max(20) });

function failure(error: unknown): CartActionState {
  if (error instanceof CartError) return { status: "error", message: error.message };
  if (error instanceof ShopifyNotConfiguredError) {
    return { status: "error", message: "Ordering isn't open yet." };
  }
  console.error("Cart action failed", error);
  return { status: "error", message: "Something went wrong. Please try again." };
}

export async function addToCart(_prev: CartActionState, formData: FormData): Promise<CartActionState> {
  const input = addSchema.safeParse(Object.fromEntries(formData));
  if (!input.success) return { status: "error", message: "Please choose an option first." };
  try {
    await addLine(input.data.variantId, input.data.quantity);
    refresh();
    return { status: "added" };
  } catch (error) {
    return failure(error);
  }
}

export async function updateCartLine(_prev: CartActionState, formData: FormData): Promise<CartActionState> {
  const input = updateSchema.safeParse(Object.fromEntries(formData));
  if (!input.success) return { status: "error", message: "That quantity isn't valid." };
  try {
    await updateLine(input.data.lineId, input.data.quantity);
    refresh();
    return { status: "idle" };
  } catch (error) {
    return failure(error);
  }
}
