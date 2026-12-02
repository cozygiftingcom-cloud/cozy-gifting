import Link from "next/link";
import { EmptyState } from "@/components/catalog/empty-state";
import { buttonStyles } from "@/components/ui/button";
import { getCustomerAccountUrl } from "@/lib/shopify/catalog";

/**
 * Links into Shopify's customer accounts. Shoppers sign in with a one-time code sent to their
 * email; Shopify shows their orders with live tracking. No passwords are stored on this site.
 */
export async function AccountLinks({ to }: { to: "account" | "orders" }) {
  const result = await getCustomerAccountUrl();
  if (result.status === "not-connected") {
    return (
      <EmptyState title="Coming soon" action={null}>
        Accounts open once our store is live.
      </EmptyState>
    );
  }
  const href = to === "orders" ? `${result.data}/orders` : result.data;
  return (
    <div className="flex flex-col items-start gap-4">
      <a href={href} className={buttonStyles({ variant: "primary", size: "lg" })}>
        {to === "orders" ? "Sign in to see your orders" : "Sign in or create an account"}
      </a>
      <p className="text-fg-muted max-w-prose text-sm">
        You&apos;ll sign in on Shopify, our secure checkout partner, with a one-time code sent to your email.
        No password needed.
      </p>
      {to === "orders" ? (
        <p className="text-fg-muted max-w-prose text-sm">
          Checked out as a guest? Your order confirmation email has a link to follow your order. Need help?{" "}
          <Link href="/contact" className="text-navy underline">
            Contact us
          </Link>
          .
        </p>
      ) : null}
    </div>
  );
}
