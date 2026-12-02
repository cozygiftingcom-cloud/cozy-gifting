import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/layout/container";
import { getArticle } from "@/lib/shopify/catalog";

export async function generateMetadata({ params }: PageProps<"/magazine/[handle]">): Promise<Metadata> {
  const result = await getArticle((await params).handle);
  if (result.status !== "ok" || !result.data) return {};
  const a = result.data;
  return {
    title: a.seo?.title ?? a.title,
    description: a.seo?.description ?? a.excerpt ?? undefined,
  };
}

export default function ArticlePage({ params }: PageProps<"/magazine/[handle]">) {
  return (
    <main id="main" className="flex-1 py-10 sm:py-16">
      <Container className="max-w-3xl">
        <Suspense fallback={null}>
          {params.then(({ handle }) => (
            <Story handle={handle} />
          ))}
        </Suspense>
      </Container>
    </main>
  );
}

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

async function Story({ handle }: { handle: string }) {
  const result = await getArticle(handle);
  if (result.status !== "ok" || !result.data) notFound();
  const a = result.data;
  return (
    <article className="flex flex-col gap-8">
      <Link href="/magazine" className="text-navy text-sm underline">
        Gift Magazine
      </Link>
      <header className="flex flex-col gap-3">
        <p className="text-gold-text text-xs tracking-[0.2em] uppercase">
          {dateFormat.format(new Date(a.publishedAt))}
          {a.authorV2 ? ` · ${a.authorV2.name}` : ""}
        </p>
        <h1 className="font-display text-navy text-4xl leading-tight sm:text-5xl">{a.title}</h1>
      </header>
      {a.image ? (
        <div className="bg-ivory relative aspect-[3/2] overflow-hidden rounded-lg">
          <Image
            src={a.image.url}
            alt={a.image.altText ?? ""}
            fill
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>
      ) : null}
      <div
        className="prose-cg text-fg flex flex-col gap-4"
        // Story HTML is written by the store owner in Shopify Admin.
        dangerouslySetInnerHTML={{ __html: a.contentHtml }}
      />
    </article>
  );
}
