/** Shape returned by the Shopify Storefront API for prices. */
export type Money = {
  amount: string;
  currencyCode: string;
};

/**
 * Format a Shopify Money value for display.
 * Never converts currency itself: it shows exactly what Shopify returned.
 */
export function formatMoney(money: Money, locale = "en-US"): string {
  const value = Number(money.amount);
  if (!Number.isFinite(value)) {
    throw new Error(`Invalid money amount: ${money.amount}`);
  }
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: money.currencyCode,
  }).format(value);
}
