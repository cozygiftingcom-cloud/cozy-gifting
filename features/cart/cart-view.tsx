import { cookies, headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { EmptyState } from "@/components/catalog/empty-state";
import { buttonStyles } from "@/components/ui";
import { LineQuantity } from "@/features/cart/line-quantity";
import { currencyName } from "@/features/locale/countries";
import { formatMoney } from "@/lib/money";
import { getCart } from "@/lib/shopify/cart";
import { ShopifyNotConfiguredError } from "@/lib/shopify/client";

/** The shopper's bag, read from Shopify. Checkout happens on Shopify's secure checkout. */
export async function CartView() {
  let cart;
  try {
    cart = await getCart();
  } catch (error) {
    if (!(error instanceof ShopifyNotConfiguredError)) throw error;
    cart = null;
  }

  if (!cart || cart.lines.length === 0) {
    return (
      <EmptyState title="Your bag is empty" action={{ label: "Explore all gifts", href: "/collections/all" }}>
        Gifts you add will appear here.
      </EmptyState>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start">
      <ul className="divide-border border-border flex flex-col divide-y border-y">
        {cart.lines.map((line) => {
          const { product } = line.merchandise;
          const image = line.merchandise.image ?? product.featuredImage;
          const variantTitle = line.merchandise.title === "Default Title" ? null : line.merchandise.title;
          return (
            <li key={line.id} className="flex gap-4 py-6">
              <div className="bg-ivory relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-md sm:w-28">
                {image ? (
                  <Image
                    src={image.url}
                    alt={image.altText ?? product.title}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                ) : null}
              </div>
              <div className="flex flex-1 flex-col gap-2">
                <div className="flex flex-wrap justify-between gap-2">
                  <div>
                    <Link
                      href={`/products/${product.handle}`}
                      className="text-navy hover:text-blue font-medium"
                    >
                      {product.title}
                    </Link>
                    {variantTitle ? <p className="text-fg-muted text-sm">{variantTitle}</p> : null}
                  </div>
                  <p className="text-navy">{formatMoney(line.cost.totalAmount)}</p>
                </div>
                {!line.merchandise.availableForSale ? (
                  <p className="text-danger text-sm">No longer available. Please remove it to check out.</p>
                ) : null}
                <LineQuantity lineId={line.id} quantity={line.quantity} title={product.title} />
              </div>
            </li>
          );
        })}
      </ul>
      <aside aria-label="Order summary" className="bg-ivory flex flex-col gap-4 rounded-lg p-6">
        <div className="text-navy flex justify-between text-lg">
          <span>Subtotal</span>
          <span>{formatMoney(cart.cost.subtotalAmount)}</span>
        </div>
        <p className="text-fg-muted text-sm">
          Shipping and taxes are calculated at checkout. You&apos;ll be charged in{" "}
          {currencyName(cart.cost.subtotalAmount.currencyCode)}; if your card uses another currency, your bank
          converts it.
        </p>
        <a href={cart.checkoutUrl} className={buttonStyles({ variant: "luxe", size: "lg" })}>
          Checkout securely
        </a>
        <p className="text-fg-muted text-xs">
          You&apos;ll complete your order on Shopify&apos;s secure checkout.
        </p>
      </aside>
    </div>
  );
}

/** Number of items in the bag, for the header badge. Renders nothing when empty or unavailable. */
export async function CartCount() {
  const count = await readCount();
  if (!count) return null;
  return (
    <span className="bg-blue text-white-cool absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full px-1 text-[11px] leading-5 font-medium">
      {count}
      <span className="sr-only"> items in bag</span>
    </span>
  );
}

async function readCount() {
  // Read request data outside the try, so Next.js can still pause prerendering here.
  await Promise.all([cookies(), headers()]);
  try {
    return (await getCart())?.totalQuantity ?? 0;
  } catch (error) {
    if (!(error instanceof ShopifyNotConfiguredError)) console.error("Bag count unavailable", error);
    return 0;
  }
}
