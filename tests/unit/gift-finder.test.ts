import { describe, expect, it } from "vitest";
import { intersectById, parseCriteria, priceFilter, priceQuery } from "@/features/gift-finder/criteria";

describe("gift finder criteria", () => {
  it("accepts only listed choices", () => {
    const c = parseCriteria({ who: "for-her", occasion: "birthday", budget: "25-50" });
    expect(c.recipient?.shopifyHandle).toBe("gifts-for-her");
    expect(c.occasion?.shopifyHandle).toBe("birthday-gifts");
    expect(c.budget?.slug).toBe("25-50");
    expect(parseCriteria({ who: "<x>", occasion: ["birthday"], budget: "999" })).toEqual({
      recipient: null,
      occasion: null,
      budget: null,
    });
  });

  it("turns budgets into Shopify price filters", () => {
    const c = parseCriteria({ budget: "250-plus" });
    expect(priceFilter(c.budget)).toEqual([{ price: { min: 250 } }]);
    expect(priceQuery(c.budget)).toBe("variants.price:>=250");
    expect(priceQuery(parseCriteria({ budget: "under-25" }).budget)).toBe(
      "variants.price:>=0 AND variants.price:<=25",
    );
    expect(priceFilter(null)).toEqual([]);
  });

  it("keeps only gifts present in every chosen collection", () => {
    const a = { id: "1" },
      b = { id: "2" },
      c = { id: "3" };
    expect(
      intersectById([
        [a, b, c],
        [c, a],
      ]),
    ).toEqual([a, c]);
    expect(intersectById([])).toEqual([]);
  });
});
