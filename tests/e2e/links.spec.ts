import { expect, test } from "@playwright/test";

/** Visits every internal link reachable from the main pages and checks none is broken. */
test("no broken internal links", async ({ page, request, isMobile }) => {
  test.skip(isMobile, "links are the same on every screen size");
  test.setTimeout(120_000);
  const start = [
    "/",
    "/about",
    "/contact",
    "/corporate",
    "/faq",
    "/gift-finder",
    "/magazine",
    "/policies/privacy",
  ];
  const seen = new Set<string>();
  for (const path of start) {
    await page.goto(path);
    const hrefs = await page
      .locator("a[href^='/']")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")!));
    hrefs.forEach((h) => seen.add(h.split("#")[0]));
  }
  const broken: string[] = [];
  for (const href of [...seen].filter(Boolean).sort()) {
    const res = await request.get(href, { maxRedirects: 5 });
    if (res.status() >= 400) broken.push(`${href} → ${res.status()}`);
  }
  expect(broken, broken.join("\n")).toEqual([]);
  expect(seen.size).toBeGreaterThan(20);
});
