import { beforeEach, describe, expect, it, vi } from "vitest";
import { isProductId, wishlist } from "@/features/wishlist/store";
import { pathForCollection } from "@/lib/collections";

const a = "gid://shopify/Product/101";
const b = "gid://shopify/Product/202";

describe("wishlist store", () => {
  beforeEach(() => window.localStorage.clear());

  it("adds, removes and keeps the newest first", () => {
    wishlist.toggle(a);
    wishlist.toggle(b);
    expect(wishlist.getSnapshot()).toEqual([b, a]);
    wishlist.toggle(a);
    expect(wishlist.getSnapshot()).toEqual([b]);
    wishlist.remove(b);
    expect(wishlist.getSnapshot()).toEqual([]);
  });

  it("ignores anything that isn't a Shopify product id, including tampered storage", () => {
    wishlist.toggle("specimen");
    expect(wishlist.getSnapshot()).toEqual([]);
    window.localStorage.setItem("cg_wishlist", JSON.stringify([a, "<script>", 5]));
    expect(wishlist.getSnapshot()).toEqual([a]);
    window.localStorage.setItem("cg_wishlist", "not json");
    expect(wishlist.getSnapshot()).toEqual([]);
    expect(isProductId(b)).toBe(true);
  });

  it("returns the same array while storage is unchanged, so React doesn't re-render", () => {
    wishlist.toggle(a);
    expect(wishlist.getSnapshot()).toBe(wishlist.getSnapshot());
  });

  it("notifies subscribers on change", () => {
    const listener = vi.fn();
    const unsubscribe = wishlist.subscribe(listener);
    wishlist.toggle(a);
    expect(listener).toHaveBeenCalledTimes(1);
    unsubscribe();
  });
});

describe("pathForCollection", () => {
  it("maps Shopify collection handles to the site's listing pages", () => {
    expect(pathForCollection("birthday-gifts")).toBe("/occasions/birthday");
    expect(pathForCollection("all")).toBe("/collections/all");
    expect(pathForCollection("some-unlisted-collection")).toBeNull();
  });
});
