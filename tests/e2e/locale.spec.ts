import { expect, test, type Locator, type Page } from "@playwright/test";

/** The visible picker (closed drawers keep a hidden copy). */
const shipTo = (scope: Locator) => scope.getByRole("combobox", { name: "Ship to" });

const savedCountry = (page: Page) =>
  expect.poll(async () => (await page.context().cookies()).find((c) => c.name === "cg_country")?.value);

test.describe("ship-to country", () => {
  test("desktop: choosing a country is remembered across pages", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop header");
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    const select = shipTo(page.getByRole("banner"));
    await expect(select).toHaveValue("US");
    await select.selectOption("GB");
    await savedCountry(page).toBe("GB");
    await expect(shipTo(page.getByRole("banner"))).toHaveValue("GB");
    await page.goto("/about");
    await expect(shipTo(page.getByRole("banner"))).toHaveValue("GB");
    const cookies = await page.context().cookies();
    expect(cookies.find((c) => c.name === "cg_country")).toMatchObject({ value: "GB", httpOnly: true });
  });

  test("mobile: the picker is in the menu", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile menu");
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const select = shipTo(page.getByRole("dialog", { name: "Menu" }));
    await select.selectOption("AU");
    await savedCountry(page).toBe("AU");
    await page.reload();
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(shipTo(page.getByRole("dialog", { name: "Menu" }))).toHaveValue("AU");
  });

  test("an unknown country from a tampered cookie falls back to the US", async ({
    page,
    context,
    isMobile,
  }) => {
    test.skip(isMobile, "desktop header");
    await page.setViewportSize({ width: 1440, height: 900 });
    await context.addCookies([{ name: "cg_country", value: "ZZ", url: test.info().project.use.baseURL! }]);
    await page.goto("/");
    await expect(shipTo(page.getByRole("banner"))).toHaveValue("US");
  });
});

test("corporate page offers a quote request that opens the email app", async ({ page }) => {
  await page.goto("/corporate");
  await expect(page.getByRole("heading", { name: "Request a quote" })).toBeVisible();
  await page.getByRole("button", { name: "Open my email app" }).click();
  await expect(page.getByText("Please enter your name.")).toBeVisible();
});

test("footer and contact page show the support address", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("main").getByRole("link", { name: "support@cozygifting.com" })).toHaveAttribute(
    "href",
    "mailto:support@cozygifting.com",
  );
  await expect(
    page.getByRole("contentinfo").getByRole("link", { name: "support@cozygifting.com" }),
  ).toBeVisible();
});
