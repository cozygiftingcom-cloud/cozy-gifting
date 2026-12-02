import { expect, test } from "@playwright/test";

test.describe("site header and footer", () => {
  test("desktop mega menu opens from the keyboard and closes with Escape", async ({ page, isMobile }) => {
    test.skip(isMobile, "the mega menu is desktop only");
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Categories" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByRole("link", { name: /Personalized Gifts/ }).first()).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("hovering then clicking keeps the mega menu open", async ({ page, isMobile }) => {
    test.skip(isMobile, "the mega menu is desktop only");
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Occasions" });
    await trigger.hover();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  test("mobile menu opens as a dialog and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "the menu button is shown on small screens");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Menu" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Gift Finder" })).toBeVisible();
    await dialog.getByRole("button", { name: "Close" }).click();
    await expect(dialog).toBeHidden();
  });

  test("bag link opens an honest empty bag", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Shopping bag" }).click();
    await expect(page).toHaveURL(/\/cart$/);
    await expect(page.getByRole("heading", { name: "Your bag is empty" })).toBeVisible();
  });

  test("search drawer focuses into a search form", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Search" }).click();
    const dialog = page.getByRole("dialog", { name: "Search" });
    await expect(dialog.getByRole("combobox", { name: "What are you looking for?" })).toBeVisible();
  });

  test("footer shows the policy links", async ({ page }) => {
    await page.goto("/");
    const policies = page.getByRole("navigation", { name: "Policies" });
    await expect(policies.getByRole("link", { name: "Privacy" })).toBeVisible();
  });

  test("missing pages show a friendly not-found page", async ({ page }) => {
    const res = await page.goto("/this-page-does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page isn't here yet.");
  });
});

test.describe("homepage honesty", () => {
  test("no prices, ratings or fake reviews are shown", async ({ page }) => {
    await page.goto("/");
    const text = await page.locator("main").innerText();
    expect(text).not.toMatch(/[$£€]\s?\d/);
    expect(text).not.toMatch(/★|out of 5|\d+ reviews/i);
    await expect(page.getByText("we don't have reviews yet", { exact: false })).toBeVisible();
    // Without the Shopify Admin token there is no sign-up form that could silently drop emails.
    await expect(page.getByRole("button", { name: "Subscribe" })).toHaveCount(0);
    await expect(page.getByText("Sign-ups open when we launch.")).toBeVisible();
  });
});
