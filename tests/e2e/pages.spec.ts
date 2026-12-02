import { expect, test } from "@playwright/test";
import { footerLinks, primaryLinks } from "../../lib/navigation";
import { categoryListings, occasionListings, recipientListings } from "../../lib/collections";

const allListings = [...categoryListings, ...occasionListings, ...recipientListings];

test.describe("core pages", () => {
  test("every menu and footer link opens a real page", async ({ request }) => {
    const paths = new Set<string>([
      ...Object.values(primaryLinks).map((l) => l.href),
      ...footerLinks.flatMap((g) => g.links.map((l) => l.href)),
      ...allListings.map((l) => l.path),
      "/account",
      "/wishlist",
      "/cart",
      "/search",
      "/about",
    ]);
    for (const path of paths) {
      const res = await request.get(path);
      expect(res.status(), path).toBe(200);
    }
  });

  test("collection pages say products are coming instead of showing invented ones", async ({ page }) => {
    await page.goto("/collections/luxury-gifts");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Luxury Gifts");
    await expect(page.getByRole("heading", { name: "Gifts arriving soon" })).toBeVisible();
    await expect(page.locator("main")).not.toContainText(/[$£]\s?\d/);
  });

  test("unknown collections and products are not found", async ({ request }) => {
    expect((await request.get("/collections/not-a-real-collection")).status()).toBe(404);
    expect((await request.get("/occasions/not-a-real-occasion")).status()).toBe(404);
    expect((await request.get("/policies/not-a-policy")).status()).toBe(404);
  });

  test("product pages show not found until the catalogue is connected", async ({ page }) => {
    await page.goto("/products/anything");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page isn't here yet.");
  });

  test("search explains it opens with the catalogue", async ({ page }) => {
    await page.goto("/search?q=candle");
    await expect(page.getByRole("searchbox", { name: "Search gifts" })).toHaveValue("candle");
    await expect(page.getByRole("heading", { name: "Search opens soon" })).toBeVisible();
  });

  test("policies are never invented", async ({ page }) => {
    await page.goto("/policies/privacy");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Privacy Policy");
    await expect(page.getByRole("heading", { name: "This policy is being finalised" })).toBeVisible();
  });

  test("product layout preview lets shoppers choose options", async ({ page }) => {
    await page.goto("/design-system/product");
    await page.getByRole("button", { name: "Option B" }).click();
    await page.getByRole("button", { name: "Large" }).click();
    await expect(page.getByRole("button", { name: "Sold out" })).toBeDisabled();
    await page.getByRole("button", { name: "Small" }).click();
    await expect(page.getByRole("button", { name: "Add to bag" })).toBeDisabled();
    await expect(page.getByText("Ordering opens when our checkout goes live.")).toBeVisible();
  });

  test("no horizontal scrolling on core pages", async ({ page }) => {
    for (const path of [
      "/collections/all",
      "/search?q=x",
      "/gift-finder",
      "/corporate",
      "/policies/terms",
      "/design-system/product",
    ]) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
  });
});
