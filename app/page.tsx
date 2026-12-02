import { Container } from "@/components/layout/container";
import { brand } from "@/lib/brand";

/**
 * Temporary holding page for the foundation phase.
 * The real homepage (3D hero, collections, gift finder) arrives in Phases 3–5.
 */
export default function HomePage() {
  return (
    <main id="main" className="bg-ivory flex flex-1 items-center py-24">
      <Container className="flex flex-col items-start gap-6">
        <p className="text-gold-text text-sm font-medium tracking-[0.2em] uppercase">{brand.name}</p>
        <h1 className="font-display text-navy max-w-3xl text-4xl leading-tight sm:text-6xl">
          {brand.heroHeadline}
        </h1>
        <p className="text-fg-muted max-w-xl text-lg">{brand.tagline}</p>
        <p className="text-fg-muted text-sm">Our boutique is being prepared. Please check back soon.</p>
      </Container>
    </main>
  );
}
