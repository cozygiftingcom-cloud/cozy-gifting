import { expect, test } from "@playwright/test";

const heroGift = "[data-hero-gift]";

// Headless Chromium needs a software renderer for WebGL.
test.use({ launchOptions: { args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"] } });

test.describe("3D hero gift", () => {
  test("reduced motion keeps the illustrated box and never loads WebGL", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.locator(heroGift)).toHaveAttribute("data-hero-gift", "art");
    await expect(page.locator(`${heroGift} canvas`)).toHaveCount(0);
  });

  test.describe("with WebGL", () => {
    test("swaps in the 3D box, opens on tap, and pauses offscreen", async ({ page, isMobile }) => {
      const errors: string[] = [];
      page.on("pageerror", (err) => errors.push(err.message));
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });

      await page.goto("/");
      const gift = page.locator(heroGift);
      if (isMobile) {
        // Phones keep the light illustrated box until the shopper asks for 3D.
        await page.waitForLoadState("networkidle");
        await expect(gift.locator("canvas")).toHaveCount(0);
        await gift.getByRole("button", { name: "Tap to open in 3D" }).click();
      }
      await expect(gift).toHaveAttribute("data-hero-gift", "3d", { timeout: 20_000 });
      const canvas = gift.locator("canvas");
      await expect(canvas).toHaveCount(1);
      await expect(gift.locator('[aria-hidden="true"]').first()).toBeAttached();

      if (!isMobile) await gift.click();
      await page.waitForTimeout(500);

      // Far below the hero, the canvas is removed so it stops using the GPU.
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await expect(canvas).toHaveCount(0);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
      expect(errors).toEqual([]);
    });
  });
});
