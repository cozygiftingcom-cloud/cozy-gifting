import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ListingPage } from "@/components/catalog/listing-page";
import { findListing, occasionListings } from "@/lib/collections";

export function generateStaticParams() {
  return occasionListings.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/occasions/[slug]">): Promise<Metadata> {
  const listing = findListing(occasionListings, (await params).slug);
  return listing ? { title: listing.title, description: listing.intro } : {};
}

export default async function Page({ params, searchParams }: PageProps<"/occasions/[slug]">) {
  const listing = findListing(occasionListings, (await params).slug);
  if (!listing) notFound();
  return <ListingPage listing={listing} eyebrow="Shop by occasion" searchParams={searchParams} />;
}
