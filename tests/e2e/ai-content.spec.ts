import { expect, test } from "@playwright/test";

// Store and AI not connected, as in CI: every answer must be honest, never invented.
test.describe("Gift Finder and Gift Magazine", () => {
  test("quiz finder keeps choices in a shareable URL and waits for the catalogue", async ({ page }) => {
    await page.goto("/gift-finder");
    // Wait for the real form: choices made in the streaming placeholder would be replaced.
    await expect(page.locator("form[action='/gift-finder']:not([aria-busy])")).toBeVisible();
    await page.getByRole("group", { name: "Who is it for?" }).getByText("For her").click();
    await page.getByRole("group", { name: "What's the occasion?" }).getByText("Birthday").click();
    await page.getByRole("group", { name: "Your budget" }).getByText("$25 to $50").click();
    await page.getByRole("button", { name: "Show gifts" }).click();
    await expect(page).toHaveURL(/who=for-her&occasion=birthday&budget=25-50/);
    await expect(page.getByText("Gift ideas arrive soon")).toBeVisible();
    await expect(page.getByRole("radio", { name: "Birthday" })).toBeChecked();
  });

  test("unknown finder choices are ignored", async ({ page }) => {
    await page.goto("/gift-finder?who=%3Cscript%3E&budget=999");
    await expect(
      page.getByRole("group", { name: "Who is it for?" }).getByRole("radio", { name: "Any" }),
    ).toBeChecked();
    await expect(page.getByText("Gift ideas arrive soon")).toHaveCount(0);
  });

  test("Gift Assistant says it opens soon instead of inventing gifts", async ({ page }) => {
    await page.goto("/gift-finder");
    await page
      .getByLabel("Your gift request")
      .fill("A birthday gift for my sister who loves fashion, budget $100");
    await page.getByRole("button", { name: "Suggest gifts" }).click();
    await expect(
      page.getByText("Our Gift Assistant opens soon. Until then, use the Gift Finder below."),
    ).toBeVisible();
  });

  test("Gift Assistant asks for more detail on a too-short request", async ({ page }) => {
    await page.goto("/gift-finder");
    const box = page.getByLabel("Your gift request");
    await box.evaluate((el) => el.removeAttribute("minlength"));
    await box.fill("gift");
    await page.getByRole("button", { name: "Suggest gifts" }).click();
    await expect(page.getByText(/Tell us a little more/)).toBeVisible();
  });

  test("magazine says stories are coming, and unknown stories are not found", async ({ page }) => {
    await page.goto("/magazine");
    await expect(page.getByText("Our first stories are being written")).toBeVisible();
    await page.goto("/magazine/not-a-real-story");
    await expect(page.getByRole("heading", { name: "This page isn't here yet." })).toBeVisible();
  });
});
