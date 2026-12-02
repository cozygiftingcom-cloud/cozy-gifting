import { describe, expect, it } from "vitest";
import { countries, currencyName, parseCountry } from "@/features/locale/countries";
import { brand } from "@/lib/brand";

describe("delivery country", () => {
  it("accepts the four markets in any case, and UK as GB", () => {
    expect(parseCountry("us")).toBe("US");
    expect(parseCountry(" GB ")).toBe("GB");
    expect(parseCountry("uk")).toBe("GB");
    expect(parseCountry("CA")).toBe("CA");
  });

  it("rejects countries the shop does not ship to and junk", () => {
    expect(parseCountry("IN")).toBeNull();
    expect(parseCountry("")).toBeNull();
    expect(parseCountry(undefined)).toBeNull();
    expect(parseCountry("US; DROP")).toBeNull();
  });

  it("lists every market once", () => {
    expect(countries.map((c) => c.code).sort()).toEqual(brand.markets.map((m) => m.country).sort());
  });

  it("names the currency a shopper is charged in", () => {
    expect(currencyName("USD")).toBe("US dollars (USD)");
    expect(currencyName("GBP")).toContain("(GBP)");
  });
});
