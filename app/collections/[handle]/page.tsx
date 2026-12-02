import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingPage } from "@/components/catalog/listing-page";
import { findListing, categoryListings } from "@/lib/collections";

export function generateStaticParams() {
  return categoryListings.map((l) => ({ handle: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[handle]">): Promise<Metadata> {
  const listing = findListing(categoryListings, (await params).handle);
  return listing ? { title: listing.title, description: listing.intro } : {};
}

export default async function Page({ params, searchParams }: PageProps<"/collections/[handle]">) {
  const listing = findListing(categoryListings, (await params).handle);
  if (!listing) notFound();
  return <ListingPage listing={listing} eyebrow="Collection" searchParams={searchParams} />;
}
