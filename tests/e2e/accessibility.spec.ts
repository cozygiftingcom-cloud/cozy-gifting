import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/** Every public page type, in its "store not connected" state. */
const pages = [
  "/",
  "/about",
  "/account",
  "/cart",
  "/collections/luxury-gifts",
  "/contact",
  "/corporate",
  "/faq",
  "/gift-finder",
  "/gift-finder?who=for-her&occasion=birthday&budget=25-50",
  "/magazine",
  "/occasions/birthday",
  "/policies/privacy",
  "/recipients/for-her",
  "/search?q=candle",
  "/track-order",
  "/wishlist",
  "/wishlist/shared?items=101,202",
  "/this-page-does-not-exist",
];

for (const path of pages) {
  test(`no WCAG 2.2 AA violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const summary = violations.map(
      (v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
    );
    expect(summary, summary.join("\n")).toEqual([]);
  });
}
