/**
 * next/image loader that asks Shopify's CDN for the right size, so the site never resizes images
 * itself (free on any host, including Cloudflare Workers).
 */
export default function shopifyImageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  const url = new URL(src);
  if (url.hostname !== "cdn.shopify.com") return src;
  url.searchParams.set("width", String(width));
  if (quality) url.searchParams.set("quality", String(quality));
  return url.toString();
}
