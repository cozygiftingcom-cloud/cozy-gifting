import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui";
import { manrope, outfit, playfair, youngSerif } from "@/lib/font-options";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Font pairings",
  robots: { index: false, follow: false },
};

const pairings = [
  {
    id: "1",
    name: "1 · Fraunces + Inter (recommended)",
    note: "Soft, slightly retro serif with playful curves: the groovy 15% without losing luxury.",
    display: "var(--font-display)",
    body: "var(--font-body)",
    variation: '"SOFT" 100, "WONK" 1',
  },
  {
    id: "2",
    name: "2 · Playfair Display + Manrope",
    note: "Classic high-contrast fashion serif. Most luxurious, least groovy.",
    display: "var(--font-opt-playfair)",
    body: "var(--font-opt-manrope)",
    variation: "normal",
  },
  {
    id: "3",
    name: "3 · Young Serif + Outfit",
    note: "Rounded, friendly retro serif with a geometric sans. Most approachable.",
    display: "var(--font-opt-young)",
    body: "var(--font-opt-outfit)",
    variation: "normal",
  },
];

/** Internal Phase 2 review page: font pairings. Not indexed. */
export default function FontPairingsPage() {
  return (
    <main
      id="main"
      className={`${playfair.variable} ${manrope.variable} ${youngSerif.variable} ${outfit.variable} py-16`}
    >
      <Container className="flex flex-col gap-16">
        <header className="flex flex-col gap-3">
          <Badge tone="accent" className="self-start">
            For review
          </Badge>
          <h1 className="font-display text-navy text-4xl">Font pairings</h1>
          <p className="text-fg-muted max-w-2xl">
            Three font pairings. The site uses pairing 1 for now; switching later is a one-file change in
            lib/fonts.ts.
          </p>
        </header>

        <section aria-labelledby="fonts" className="flex flex-col gap-8">
          <h2 id="fonts" className="font-display text-2xl">
            Font pairings
          </h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {pairings.map((p) => (
              <article
                key={p.id}
                className="border-border bg-bg-elevated flex flex-col gap-4 rounded-lg border p-6"
              >
                <h3 className="text-gold-text text-sm font-medium tracking-[0.15em] uppercase">{p.name}</h3>
                <p
                  className="text-navy text-3xl leading-tight"
                  style={{ fontFamily: p.display, fontVariationSettings: p.variation }}
                >
                  {brand.heroHeadline}
                </p>
                <p style={{ fontFamily: p.body }} className="text-fg text-base">
                  Thoughtfully chosen gifts for every occasion, delivered across the USA, UK, Australia and
                  Canada.
                </p>
                <p style={{ fontFamily: p.body }} className="text-navy text-sm font-medium tracking-wide">
                  All Gifts · Luxury · Seasonal · Corporate · Gift Finder
                </p>
                <p className="text-fg-muted mt-auto text-sm">{p.note}</p>
              </article>
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}
