import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { brand } from "@/lib/brand";

export const metadata: Metadata = { title: "About us", description: `The story behind ${brand.name}.` };

export default function AboutPage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader eyebrow="Our story" title="We believe the right gift can make someone's whole day." />
      <Container className="text-fg flex max-w-3xl flex-col gap-6 py-14 text-lg">
        <p>
          {brand.name} brings together gifts we would be proud to give ourselves: elegant, joyful and a little
          unexpected.
        </p>
        <p>
          We&apos;re a new boutique serving gift-givers in the USA, the UK, Australia and Canada, with gifts
          for every person and every occasion, from birthdays and weddings to thank-yous and corporate
          celebrations.
        </p>
        <p className="font-display text-navy text-2xl">{brand.tagline}</p>
      </Container>
    </main>
  );
}
