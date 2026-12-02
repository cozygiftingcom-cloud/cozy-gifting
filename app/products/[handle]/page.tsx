import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductDetails } from "@/components/catalog/product-details";
import { Container } from "@/components/layout/container";
import { getProduct } from "@/lib/shopify/catalog";

export async function generateMetadata({ params }: PageProps<"/products/[handle]">): Promise<Metadata> {
  const result = await getProduct((await params).handle);
  if (result.status !== "ok" || !result.data) return {};
  const p = result.data;
  return { title: p.seo.title ?? p.title, description: p.seo.description ?? undefined };
}

export default function ProductPage({ params }: PageProps<"/products/[handle]">) {
  return (
    <main id="main" className="flex-1 py-10 sm:py-16">
      <Container>
        <Suspense fallback={<div className="bg-silver-30 aspect-[4/5] max-w-xl animate-pulse rounded-lg" />}>
          {params.then(({ handle }) => (
            <Product handle={handle} />
          ))}
        </Suspense>
      </Container>
    </main>
  );
}

async function Product({ handle }: { handle: string }) {
  const result = await getProduct(handle);
  if (result.status !== "ok" || !result.data) notFound();
  return <ProductDetails product={result.data} />;
}
