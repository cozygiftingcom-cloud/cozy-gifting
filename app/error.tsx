"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Container } from "@/components/layout/container";
import { buttonStyles } from "@/components/ui";

/** Shown when a page can't load, for example when Shopify is briefly unreachable. */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main" className="bg-ivory flex flex-1 items-center py-24">
      <title>Something went wrong | Cozy Gifting</title>
      <meta name="robots" content="noindex" />
      <Container className="flex flex-col items-start gap-5">
        <p className="text-gold-text text-xs font-medium tracking-[0.2em] uppercase">
          Temporarily unavailable
        </p>
        <h1 className="font-display text-navy max-w-2xl text-4xl leading-tight sm:text-5xl">
          We couldn&apos;t load this page.
        </h1>
        <p className="text-fg-muted max-w-xl text-lg">
          Our shop didn&apos;t respond just now. Please try again in a moment.
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={reset} className={buttonStyles()}>
            Try again
          </button>
          <Link href="/" className={buttonStyles({ variant: "secondary" })}>
            Back to the homepage
          </Link>
        </div>
      </Container>
    </main>
  );
}
