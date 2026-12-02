import { formatMoney } from "@/lib/money";
import type { Money } from "@/lib/shopify/types";

/** Shows a Shopify price. Prices are never typed in by hand. */
export function Price({ min, max, className }: { min: Money; max?: Money; className?: string }) {
  const from = max && Number(max.amount) > Number(min.amount);
  return (
    <span className={className}>
      {from ? "From " : null}
      {formatMoney(min)}
    </span>
  );
}
