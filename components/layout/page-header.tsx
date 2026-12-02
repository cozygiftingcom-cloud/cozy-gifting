import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";

/** Standard page title band used by listing and content pages. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="bg-ivory py-14 sm:py-20">
      <Container className="flex flex-col items-start gap-4">
        {eyebrow ? (
          <p className="text-gold-text text-xs font-medium tracking-[0.2em] uppercase">{eyebrow}</p>
        ) : null}
        <h1 className="font-display text-navy max-w-3xl text-4xl leading-tight sm:text-5xl">{title}</h1>
        {intro ? <div className="text-fg-muted max-w-2xl text-lg">{intro}</div> : null}
        {children}
      </Container>
    </div>
  );
}
