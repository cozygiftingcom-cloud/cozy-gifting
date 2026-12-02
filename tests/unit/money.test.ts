import { describe, expect, it } from "vitest";
import { formatMoney } from "@/lib/money";

describe("formatMoney", () => {
  it("formats USD", () => {
    expect(formatMoney({ amount: "49.5", currencyCode: "USD" })).toBe("$49.50");
  });

  it("formats GBP with a UK locale", () => {
    expect(formatMoney({ amount: "1200", currencyCode: "GBP" }, "en-GB")).toBe("£1,200.00");
  });

  it("rejects invalid amounts instead of showing a wrong price", () => {
    expect(() => formatMoney({ amount: "abc", currencyCode: "USD" })).toThrow(/Invalid money amount/);
  });
});
