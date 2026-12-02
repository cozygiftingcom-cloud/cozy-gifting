import { expect, test } from "@playwright/test";

// These run with the store not connected, as in CI: every state must be honest.
test.describe("customer features", () => {
  test("empty wishlist explains how to save gifts", async ({ page }) => {
    await page.goto("/wishlist");
    await expect(
      page.getByText("Nothing saved yet. Tap the heart on any gift to keep it here."),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Browse gifts" })).toHaveAttribute(
      "href",
      "/collections/all",
    );
  });

  test("saved gifts wait for the catalogue instead of showing invented products", async ({ page }) => {
    await page.addInitScript(() =>
      window.localStorage.setItem("cg_wishlist", JSON.stringify(["gid://shopify/Product/1"])),
    );
    await page.goto("/wishlist");
    await expect(page.getByText("Your saved gifts will appear once our catalogue is live.")).toBeVisible();
  });

  test("search suggestions say search opens with the catalogue", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Search" }).click();
    const box = page.getByRole("dialog", { name: "Search" }).getByRole("combobox");
    await box.fill("candle");
    await expect(page.getByText("Search opens once our catalogue is live.")).toBeVisible();
    await box.press("Enter");
    await expect(page).toHaveURL(/\/search\?q=candle/);
  });

  test("account and order tracking wait for the store", async ({ page }) => {
    for (const path of ["/account", "/track-order"]) {
      await page.goto(path);
      await expect(page.getByText("Accounts open once our store is live.")).toBeVisible();
    }
  });
});
