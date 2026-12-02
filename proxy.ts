import { NextResponse, type NextRequest } from "next/server";
import { categoryListings, occasionListings, recipientListings } from "@/lib/collections";

const known: Record<string, Set<string>> = {
  collections: new Set(categoryListings.map((l) => l.slug)),
  occasions: new Set(occasionListings.map((l) => l.slug)),
  recipients: new Set(recipientListings.map((l) => l.slug)),
  policies: new Set(["privacy", "terms", "shipping", "returns", "cancellation", "cookies"]),
};

/**
 * Listing and policy pages stream, so a page can no longer change its status code once it
 * starts. Unknown slugs are answered here instead, with a real 404 for shoppers and search engines.
 */
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (slug && known[section] && !known[section].has(slug)) {
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/collections/:slug", "/occasions/:slug", "/recipients/:slug", "/policies/:slug"],
};
