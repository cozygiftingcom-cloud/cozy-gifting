import { isProductId } from "@/features/wishlist/store";
import { getProductsById } from "@/lib/shopify/catalog";

/** Current details for the product ids saved in a shopper's wishlist. */
export async function GET(request: Request) {
  const ids = (new URL(request.url).searchParams.get("ids") ?? "")
    .split(",")
    .filter(isProductId)
    .slice(0, 50);
  try {
    return Response.json(await getProductsById(ids));
  } catch {
    return Response.json({ status: "error" }, { status: 502 });
  }
}
