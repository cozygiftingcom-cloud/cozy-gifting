import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingPage } from "@/components/catalog/listing-page";
import { findListing, recipientListings } from "@/lib/collections";

export function generateStaticParams() {
  return recipientListings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/recipients/[slug]">): Promise<Metadata> {
  const listing = findListing(recipientListings, (await params).slug);
  return listing ? { title: listing.title, description: listing.intro } : {};
}

export default async function Page({ params, searchParams }: PageProps<"/recipients/[slug]">) {
  const listing = findListing(recipientListings, (await params).slug);
  if (!listing) notFound();
  return <ListingPage listing={listing} eyebrow="Shop by recipient" searchParams={searchParams} />;
}
