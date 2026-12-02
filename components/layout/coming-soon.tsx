import Link from "next/link";
import type { ReactNode } from "react";
import { EmptyState } from "@/components/catalog/empty-state";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import type { NavLink } from "@/lib/navigation";

/** A real page whose feature switches on in a later phase. Says so plainly. */
export function ComingSoonPage({
  eyebrow,
  title,
  intro,
  status,
  children,
  links,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  /** One honest sentence about when this becomes available. */
  status: ReactNode;
  children?: ReactNode;
  links?: { heading: string; items: NavLink[] };
}) {
  return (
    <main id="main" className="flex-1">
      <PageHeader eyebrow={eyebrow} title={title} intro={intro} />
      <Container className="flex flex-col gap-12 py-12">
        {children}
        <EmptyState title="Coming soon" action={null}>
          {status}
        </EmptyState>
        {links ? (
          <nav aria-label={links.heading} className="flex flex-col gap-4">
            <h2 className="text-gold-text text-xs font-medium tracking-[0.2em] uppercase">{links.heading}</h2>
            <ul className="flex flex-wrap gap-3">
              {links.items.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="border-silver text-navy hover:border-navy inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-medium"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </Container>
    </main>
  );
}
