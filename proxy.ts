import { NextResponse, type NextRequest } from "next/server";
import { categoryListings, occasionListings, recipientListings } from "@/lib/collections";

const APEX_HOST = "cozygifting.com";
const WWW_HOST = `www.${APEX_HOST}`;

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
  // One address for search engines: www.cozygifting.com permanently redirects to cozygifting.com.
  if (request.headers.get("host")?.toLowerCase() === WWW_HOST) {
    const url = new URL(request.nextUrl.pathname + request.nextUrl.search, `https://${APEX_HOST}`);
    return NextResponse.redirect(url, 301);
  }

  const [, section, slug, extra] = request.nextUrl.pathname.split("/");
  if (extra !== undefined) return NextResponse.next();
  if (slug && known[section] && !known[section].has(slug)) {
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  // Every path except Next.js build files, so www requests redirect wherever they land.
  matcher: ["/((?!_next/static|_next/image).*)"],
};
