import Link from "next/link";
import { Container } from "@/components/layout/container";
import { buttonStyles } from "@/components/ui";

export default function NotFound() {
  return (
    <main id="main" className="bg-ivory flex flex-1 items-center py-24">
      <Container className="flex flex-col items-start gap-5">
        <p className="text-gold-text text-xs font-medium tracking-[0.2em] uppercase">Page not available</p>
        <h1 className="font-display text-navy max-w-2xl text-4xl leading-tight sm:text-5xl">
          This page isn&apos;t here yet.
        </h1>
        <p className="text-fg-muted max-w-xl text-lg">
          Our boutique is still being prepared, so some pages are on their way. Please check back soon.
        </p>
        <Link href="/" className={buttonStyles()}>
          Back to the homepage
        </Link>
      </Container>
    </main>
  );
}
