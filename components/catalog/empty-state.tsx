import Link from "next/link";
import type { ReactNode } from "react";
import { buttonStyles } from "@/components/ui";

/** Honest "nothing here yet" message with a way forward. */
export function EmptyState({
  title,
  children,
  action = { label: "Back to the homepage", href: "/" },
}: {
  title: string;
  children?: ReactNode;
  action?: { label: string; href: string } | null;
}) {
  return (
    <div className="border-silver flex flex-col items-center gap-4 rounded-lg border border-dashed px-6 py-16 text-center">
      <span aria-hidden="true" className="bg-gold size-3 rotate-45" />
      <h2 className="font-display text-navy text-2xl">{title}</h2>
      {children ? <div className="text-fg-muted max-w-md">{children}</div> : null}
      {action ? (
        <Link href={action.href} className={buttonStyles({ variant: "secondary" })}>
          {action.label}
        </Link>
      ) : null}
    </div>
  );
}
