import { expect, test } from "@playwright/test";

test.describe("foundation", () => {
  test("home page shows the approved headline with no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      // Failed requests are checked below, with their URL.
      if (msg.type() === "error" && !msg.text().startsWith("Failed to load resource"))
        errors.push(msg.text());
    });
    page.on("response", (res) => {
      if (res.status() >= 400) errors.push(`${res.status()} ${res.url()}`);
    });
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Make Someone's World a Little More Wonderful.",
    );
    await expect(page).toHaveTitle(/Cozy Gifting/);
    expect(errors).toEqual([]);
  });

  test("skip link is the first keyboard stop", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard navigation is a desktop check");
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  });

  test("no horizontal scrolling", async ({ page }) => {
    for (const path of ["/", "/design-system", "/design-system/brand", "/this-page-does-not-exist"]) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });

  test("design system page is hidden from search engines", async ({ page }) => {
    await page.goto("/design-system");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  });

  test("robots.txt blocks indexing outside production", async ({ request }) => {
    const res = await request.get("/robots.txt");
    expect(await res.text()).toContain("Disallow: /");
  });
});
