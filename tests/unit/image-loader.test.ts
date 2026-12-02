import { describe, expect, it } from "vitest";
import shopifyImageLoader from "@/lib/shopify-image-loader";

describe("Shopify image loader", () => {
  it("asks Shopify's CDN for the needed width", () => {
    expect(
      shopifyImageLoader({ src: "https://cdn.shopify.com/s/files/1/a.jpg?v=1", width: 640, quality: 75 }),
    ).toBe("https://cdn.shopify.com/s/files/1/a.jpg?v=1&width=640&quality=75");
  });
  it("leaves other images alone", () => {
    expect(shopifyImageLoader({ src: "https://example.com/a.jpg", width: 640 })).toBe(
      "https://example.com/a.jpg",
    );
  });
});
