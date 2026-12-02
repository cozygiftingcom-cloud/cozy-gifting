import { describe, expect, it } from "vitest";
import { seasons, spotlightFor } from "@/lib/home-content";
import { occasions } from "@/lib/navigation";

const on = (iso: string) => spotlightFor(new Date(`${iso}T12:00:00Z`)).id;

describe("seasonal homepage", () => {
  it("follows the gifting calendar", () => {
    expect(on("2026-12-02")).toBe("christmas");
    expect(on("2026-12-25")).toBe("christmas");
    expect(on("2026-12-26")).toBe("new-year");
    expect(on("2027-01-03")).toBe("new-year");
    expect(on("2027-02-01")).toBe("valentines");
    expect(on("2027-02-15")).toBe("everyday");
    expect(on("2027-10-31")).toBe("halloween");
    expect(on("2027-07-04")).toBe("everyday");
  });

  it("only links to occasion pages that exist", () => {
    const hrefs = new Set(occasions.map((o) => o.href));
    for (const s of seasons) expect(hrefs.has(s.href), s.href).toBe(true);
  });
});
