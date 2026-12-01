import { expect, test } from "@playwright/test";

const variants = ["razanj", "izlog"] as const;
const pages = ["", "/menu", "/contact"];

test("chooser links to both concepts", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /Ražanj/ })).toHaveAttribute("href", "/razanj");
  await expect(page.getByRole("link", { name: /Izlog/ })).toHaveAttribute("href", "/izlog");
});

for (const v of variants) {
  for (const p of pages) {
    test(`${v}${p || "/"} renders without errors or sideways scroll`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      await page.goto(`/${v}${p}`);
      await expect(page.locator("h1").first()).toBeVisible();
      await page.waitForLoadState("networkidle");
      const [sw, iw] = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
      expect(sw).toBeLessThanOrEqual(iw);
      const broken = await page.evaluate(() =>
        [...document.images].filter((i) => i.complete && i.loading !== "lazy" && i.naturalWidth === 0).map((i) => i.currentSrc || i.src),
      );
      expect(broken).toEqual([]);
      expect(errors).toEqual([]);
    });
  }

  test(`${v}: order flow from menu to confirmation`, async ({ page }) => {
    await page.goto(`/${v}/menu`);
    await page.getByRole("button", { name: /Beef döner combo/ }).first().click();
    const sheet = page.getByRole("dialog", { name: "Beef döner combo" });
    await expect(sheet).toBeVisible();
    await sheet.getByLabel("Your drink (0.33 l)").selectOption("Fanta");
    await sheet.getByRole("button", { name: "One more" }).click();
    await sheet.getByRole("button", { name: /Add to order · 39,98 €/ }).click();
    await expect(sheet).toBeHidden();
    const isPhone = (page.viewportSize()?.width ?? 1440) < 900;
    await (isPhone ? page.locator(".mbar .mid") : page.locator(".hd .cartb")).click();
    const cart = page.getByRole("dialog", { name: "Your order" });
    await expect(cart).toContainText("with Fanta");
    await expect(cart).toContainText("39,98 €");
    await cart.getByRole("button", { name: "Checkout" }).click();
    const co = page.getByRole("dialog", { name: "Checkout" });
    await co.getByLabel("Address").fill("Split 21000");
    await co.getByLabel("Name").fill("Ana");
    await co.getByLabel("Phone").fill("091 111 2222");
    await co.getByRole("button", { name: "Place order" }).click();
    await expect(co).toContainText("We deliver only within Dubrovnik 20000.");
    await co.getByLabel("Address").fill("Dubrovnik");
    await co.getByRole("button", { name: "Place order" }).click();
    await expect(co).toContainText("Add your street, number and 20000.");
    await co.getByLabel("Address").fill("Ulica od Tabakarije 4, 20000 Dubrovnik");
    await co.getByRole("button", { name: "Place order" }).click();
    await expect(page.getByRole("dialog", { name: "Order placed" })).toBeVisible();
  });

  test(`${v}: unpriced items cannot be ordered`, async ({ page }) => {
    await page.goto(`/${v}/menu`);
    await page.getByRole("button", { name: /Chicken bucket/ }).first().click();
    const sheet = page.getByRole("dialog", { name: "Chicken bucket" });
    await expect(sheet).toContainText("The price comes with our full menu");
    await expect(sheet.getByRole("button", { name: /Add to order/ })).toHaveCount(0);
    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();
  });
}
