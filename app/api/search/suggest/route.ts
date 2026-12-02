import { getSearchSuggestions } from "@/lib/shopify/catalog";

/** Search-as-you-type for the header search. Returns real Shopify results only. */
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q")?.trim().slice(0, 60) ?? "";
  if (q.length < 2)
    return Response.json({ status: "ok", data: { queries: [], products: [], collections: [] } });
  try {
    return Response.json(await getSearchSuggestions(q), {
      headers: { "Cache-Control": "public, max-age=60" },
    });
  } catch {
    return Response.json({ status: "error" }, { status: 502 });
  }
}
