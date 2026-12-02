"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";
import { COUNTRY_COOKIE, parseCountry } from "@/features/locale/countries";
import { setCartCountry } from "@/lib/shopify/cart";
import { ShopifyNotConfiguredError } from "@/lib/shopify/client";

/** Saves the shopper's delivery country and tells Shopify, so checkout starts in that country. */
export async function chooseCountry(formData: FormData): Promise<void> {
  const country = parseCountry(String(formData.get("country") ?? ""));
  if (!country) return;
  (await cookies()).set(COUNTRY_COOKIE, country, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  try {
    await setCartCountry(country);
  } catch (error) {
    // The choice is saved either way; Shopify checkout also lets the shopper pick the country.
    if (!(error instanceof ShopifyNotConfiguredError)) console.error("Could not update bag country", error);
  }
  refresh();
}
