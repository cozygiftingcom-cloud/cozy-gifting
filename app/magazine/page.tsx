import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { EmptyState } from "@/components/catalog/empty-state";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { getMagazineArticles } from "@/lib/shopify/catalog";

export const metadata: Metadata = {
  title: "Gift Magazine",
  description: "Gift guides, inspiration and seasonal stories from Cozy Gifting.",
};

export default function MagazinePage() {
  return (
    <main id="main" className="flex-1">
      <PageHeader eyebrow="Gift Magazine" title="Gift guides, inspiration and seasonal stories" />
      <Container className="py-12">
        <Suspense fallback={null}>
          <Articles />
        </Suspense>
      </Container>
    </main>
  );
}

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

async function Articles() {
  const result = await getMagazineArticles();
  if (result.status !== "ok" || !result.data.length) {
    return (
      <EmptyState
        title="Our first stories are being written"
        action={{ label: "Find a gift", href: "/gift-finder" }}
      >
        Gift guides and seasonal stories will appear here soon.
      </EmptyState>
    );
  }
  return (
    <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
      {result.data.map((a) => (
        <li key={a.handle}>
          <Link href={`/magazine/${a.handle}`} className="group flex flex-col gap-3">
            <div className="bg-ivory relative aspect-[3/2] overflow-hidden rounded-lg">
              {a.image ? (
                <Image
                  src={a.image.url}
                  alt={a.image.altText ?? ""}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : null}
            </div>
            <p className="text-gold-text text-xs tracking-[0.2em] uppercase">
              {dateFormat.format(new Date(a.publishedAt))}
            </p>
            <h2 className="font-display text-navy group-hover:text-blue text-xl">{a.title}</h2>
            {a.excerpt ? <p className="text-fg-muted text-sm">{a.excerpt}</p> : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
