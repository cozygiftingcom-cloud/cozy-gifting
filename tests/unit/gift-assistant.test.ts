import { describe, expect, it, vi } from "vitest";
import {
  budgetFor,
  cleanReason,
  suggestGifts,
  type AssistantDeps,
} from "@/features/gift-assistant/assistant";
import { AiNotConfiguredError, AiUnavailableError } from "@/lib/ai/workers-ai";
import type { ProductCard } from "@/lib/shopify/types";

const product = (id: string, price: string): ProductCard => ({
  id: `gid://shopify/Product/${id}`,
  handle: `test-${id}`,
  title: `Test product ${id}`,
  availableForSale: true,
  featuredImage: null,
  priceRange: {
    minVariantPrice: { amount: price, currencyCode: "USD" },
    maxVariantPrice: { amount: price, currencyCode: "USD" },
  },
});

const understood = { recipient: "for-her", occasion: "birthday", budgetMax: 100, keywords: ["scarf"] };

function deps(overrides: Partial<AssistantDeps> = {}): AssistantDeps {
  return {
    ai: vi.fn(),
    findGifts: vi.fn().mockResolvedValue({
      status: "ok",
      data: [product("1", "40"), product("2", "150"), product("3", "60")],
    }),
    searchProducts: vi.fn().mockResolvedValue({ status: "ok", data: [] }),
    ...overrides,
  };
}

describe("Gift Assistant", () => {
  it("says it's not set up when no AI keys are configured", async () => {
    const d = deps({ ai: vi.fn().mockRejectedValue(new AiNotConfiguredError()) });
    expect(await suggestGifts("gift for my sister", d)).toEqual({
      status: "unavailable",
      reason: "not-configured",
    });
  });

  it("reports busy (so the quiz is offered) when the free allowance is used up", async () => {
    const d = deps({
      ai: vi.fn().mockRejectedValue(new AiUnavailableError("Workers AI responded 429", 429)),
    });
    expect(await suggestGifts("gift for my sister", d)).toEqual({ status: "unavailable", reason: "busy" });
  });

  it("recommends only real candidates within budget and drops invented ones", async () => {
    const ai = vi
      .fn()
      .mockResolvedValueOnce(understood)
      .mockResolvedValueOnce({
        picks: [
          { index: 1, reason: "Soft and elegant for everyday wear." },
          { index: 7, reason: "Not a real product." },
          { index: 1, reason: "Duplicate." },
          { index: 0, reason: "Only $10 and arrives in 2 days!" },
        ],
      });
    const d = deps({ ai });
    const result = await suggestGifts("Birthday gift for my sister, budget $100", d);
    expect(d.findGifts).toHaveBeenCalledWith(["gifts-for-her", "birthday-gifts"], [], "");
    expect(result.status).toBe("ok");
    if (result.status !== "ok") return;
    // Candidates over $100 were removed before the AI saw them: index 1 is product 3.
    expect(result.suggestions.map((s) => [s.product.id, s.reason])).toEqual([
      ["gid://shopify/Product/3", "Soft and elegant for everyday wear."],
      ["gid://shopify/Product/1", null],
    ]);
  });

  it("still shows real matches without reasons if the second AI step fails", async () => {
    const ai = vi
      .fn()
      .mockResolvedValueOnce(understood)
      .mockRejectedValueOnce(new AiUnavailableError("timeout"));
    const result = await suggestGifts("Birthday gift for my sister", deps({ ai }));
    expect(result.status === "ok" && result.suggestions.every((s) => s.reason === null)).toBe(true);
  });

  it("ignores choices the site doesn't have and reports no match honestly", async () => {
    const ai = vi
      .fn()
      .mockResolvedValueOnce({ recipient: "for-cats", occasion: "<x>", budgetMax: null, keywords: [] });
    const result = await suggestGifts("something nice", deps({ ai }));
    expect(result).toEqual({
      status: "no-match",
      criteria: { recipient: null, occasion: null, budget: null },
    });
  });

  it("is honest when the catalogue is offline", async () => {
    const ai = vi.fn().mockResolvedValueOnce(understood);
    const d = deps({ ai, findGifts: vi.fn().mockResolvedValue({ status: "not-connected" }) });
    expect(await suggestGifts("Birthday gift for my sister", d)).toEqual({
      status: "unavailable",
      reason: "catalogue-offline",
    });
  });
});

describe("helpers", () => {
  it("maps a maximum spend to the smallest covering budget band", () => {
    expect(budgetFor(100)?.slug).toBe("50-100");
    expect(budgetFor(20)?.slug).toBe("under-25");
    expect(budgetFor(1000)?.slug).toBe("250-plus");
    expect(budgetFor(null)).toBeNull();
  });

  it("removes prices, links, delivery promises and markup from reasons", () => {
    expect(cleanReason("<b>Lovely</b>   gift")).toBe("Lovely gift");
    expect(cleanReason("Costs £20")).toBeNull();
    expect(cleanReason("See www.example.com")).toBeNull();
    expect(cleanReason("Ships in 3 days")).toBeNull();
  });
});
