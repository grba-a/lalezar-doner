import { expect, test } from "@playwright/test";

const pages = ["/", "/menu", "/contact", "/new"];

test("old /izlog links land on the same page at the root; /razanj is gone", async ({ page }) => {
  await page.goto("/izlog/menu");
  await expect(page).toHaveURL(/\/menu$/);
  await expect(page.locator("h1")).toHaveText("Menu");
  await page.goto("/izlog");
  await expect(page).toHaveURL(/\/$/);
  const res = await page.goto("/razanj");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Page not found");
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe("rgb(247, 240, 227)");
});

test("a basket saved under the old /izlog key survives the move", async ({ page }) => {
  // seed storage on a static file of the same origin, so no page code can race the write
  await page.goto("/brand/lalezar-emblem-gold.svg");
  await page.evaluate(() => {
    localStorage.removeItem("lalezar-cart");
    localStorage.setItem("lalezar-cart-izlog", JSON.stringify([{ id: "dc1", q: 2, drink: "Fanta" }]));
  });
  await page.goto("/menu");
  const isPhone = (page.viewportSize()?.width ?? 1440) < 900;
  const cartButton = isPhone ? page.locator(".mbar .mid") : page.locator(".hd .cartb");
  await expect(cartButton).toContainText("2");
  await cartButton.click();
  await expect(page.getByRole("dialog", { name: "Your order" })).toContainText("39,98 €");
  expect(await page.evaluate(() => localStorage.getItem("lalezar-cart-izlog"))).toBeNull();
});

for (const p of pages) {
  test(`${p} renders without errors or sideways scroll`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(p);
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

test(`order flow from menu to confirmation`, async ({ page }) => {
  await page.goto("/menu");
  await page.getByRole("button", { name: /Beef döner combo/ }).first().click();
  const sheet = page.getByRole("dialog", { name: "Beef döner combo" });
  await expect(sheet).toBeVisible();
  await sheet.getByRole("group", { name: "Your drink (0.33 l)" }).getByRole("radio", { name: "Fanta" }).check();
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
  await expect(co).toContainText("Cash on delivery");
  await expect(co.getByRole("button", { name: "Card" })).toHaveCount(0);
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

test(`unpriced items cannot be ordered`, async ({ page }) => {
  await page.goto("/menu");
  await page.getByRole("button", { name: /Chicken bucket/ }).first().click();
  const sheet = page.getByRole("dialog", { name: "Chicken bucket" });
  await expect(sheet).toContainText("The price comes with our full menu");
  await expect(sheet.getByRole("button", { name: /Add to order/ })).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
});

test("/new: order from the Instagram menu board, cart in the header", async ({ page }) => {
  await page.goto("/new");
  await expect(page.locator(".nh .pill")).toHaveText("LALEZAR");
  await expect(page.getByRole("button", { name: /Beef doner wrap \(180 g\)/ })).toContainText("Price on 10.09.2026.: 14,99 €");
  await page.getByRole("button", { name: /Beef doner wrap \(180 g\)/ }).click();
  const sheet = page.getByRole("dialog", { name: "Beef doner wrap (180 g)" });
  await expect(sheet).toBeVisible();
  await sheet.getByRole("button", { name: /Add to order · 14,50 €/ }).click();
  await expect(sheet).toBeHidden();
  await page.getByRole("button", { name: /3 pcs/ }).click();
  await page.getByRole("dialog", { name: "Chicken bucket 3 pcs" }).getByRole("button", { name: /Add to order · 26,00 €/ }).click();
  await page.locator(".nh .ord").click();
  await expect(page.getByRole("dialog", { name: "Your order" })).toContainText("40,50 €");
});

test("/new: every dish sits on a disc with its photo or its name", async ({ page }) => {
  await page.goto("/new");
  const cards = page.locator(".board .dish");
  await expect(cards).toHaveCount(10);
  const imgs = page.locator(".board .disc img");
  await expect(imgs).toHaveCount(7);
  for (const img of await imgs.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  }
  await expect(page.locator(".board .disc .nm")).toHaveText(["Beefsandwich", "Chickensandwich", "Chickenplate"]);
  await expect(page.getByRole("button", { name: /Salmon bowl/ })).toContainText("Price on 10.09.2026.: 17,50 €");
});
