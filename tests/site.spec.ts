import { expect, test } from "@playwright/test";

test("old addresses land on the new site; /razanj is gone", async ({ page }) => {
  await page.goto("/new");
  await expect(page).toHaveURL(/\/$/);
  await page.goto("/izlog/contact");
  await expect(page).toHaveURL(/\/contact$/);
  await page.goto("/izlog/menu");
  await expect(page).toHaveURL(/\/menu$/);
  await expect(page.locator("h1")).toHaveText("Menu");
  const res = await page.goto("/razanj");
  expect(res?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveText("Page not found");
  await expect(page.locator(".nh .pill")).toHaveText("LALEZAR");
});

for (const p of ["/", "/menu", "/contact"]) {
  test(`${p} renders without errors, sideways scroll or the word doner outside the dish names`, async ({ page }) => {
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
    // dish names and descriptions come from their menu as written (Petar 2026-12-02); everything else says Lalezar only
    const loose = await page.evaluate(() => {
      const clone = document.body.cloneNode(true) as HTMLElement;
      clone.querySelectorAll("script, style, noscript, template, .mcat, .mchips, .board .cat").forEach((n) => n.remove());
      return (clone.innerText.match(/d[öo]ner/gi) ?? []).length + (document.title.match(/d[öo]ner/gi) ?? []).length;
    });
    expect(loose).toBe(0);
  });
}

test("home: LALEZAR over a beef bowl, rice bowls on discs, link to the full menu", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".nhero .word .w").first()).toHaveText("Lalezar");
  await expect(page.locator(".nhero h1")).toHaveText("A restaurant by the Pile Gate");
  const imgs = page.locator(".board .disc img");
  await expect(imgs).toHaveCount(4);
  for (const img of await imgs.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  }
  await expect(page.getByRole("button", { name: /Chicken bowl/ })).toContainText("Price on 10.09.2026.: 14,50 €");
  await page.getByRole("link", { name: "See the full menu" }).click();
  await expect(page).toHaveURL(/\/menu$/);
});

test("menu: every dish of their 16 categories with its price and the 10.09.2026 price", async ({ page }) => {
  await page.goto("/menu");
  await expect(page.locator(".mcat")).toHaveCount(16);
  await expect(page.locator(".mchips a")).toHaveCount(16);
  const rows = page.locator(".mcat .dish");
  await expect(rows).toHaveCount(65);
  for (const r of await rows.all()) {
    await expect(r.locator(".pc")).toHaveText(/^\d+,\d\d €$/);
    await expect(r.locator("small")).toHaveText(/^Price on 10\.09\.2026\.: \d+,\d\d €$/);
  }
  // a photo where we have one, otherwise the name on the orange disc, and that name never leaves the disc
  await expect(page.locator(".mcat .disc img")).toHaveCount(21);
  const spill = await page.evaluate(() =>
    [...document.querySelectorAll(".mcat .disc .nm")].flatMap((n) => {
      const d = n.parentElement!.getBoundingClientRect();
      const q = n.getBoundingClientRect();
      const ok = q.left >= d.left + d.width * 0.12 && q.right <= d.right - d.width * 0.12 && q.top >= d.top + d.height * 0.12 && q.bottom <= d.bottom - d.height * 0.12;
      return ok ? [] : [n.textContent];
    }),
  );
  expect(spill).toEqual([]);
  await expect(page.getByRole("button", { name: /Chicken strips/ })).toContainText("7,50 €");
  await expect(page.getByRole("button", { name: /Chicken strips/ })).toContainText("Price on 10.09.2026.: 5,50 €");
  await expect(page.getByRole("button", { name: /Lale party box/ })).toContainText("132,00 €");
  await page.locator(".mchips a", { hasText: "Desserts" }).click();
  await expect(page).toHaveURL(/#desserts$/);
  await expect(page.locator("#desserts h2")).toBeInViewport();
});

test("order flow from the menu page to confirmation", async ({ page }) => {
  await page.goto("/menu");
  await page.getByRole("button", { name: /Classic smash burger/ }).click();
  const sheet = page.getByRole("dialog", { name: "Classic smash burger" });
  await expect(sheet).toBeVisible();
  await sheet.getByRole("button", { name: "One more" }).click();
  await sheet.getByRole("button", { name: /Add to order · 31,00 €/ }).click();
  await expect(sheet).toBeHidden();
  await page.getByRole("button", { name: /Chicken bucket 3 pcs/ }).click();
  await page.getByRole("dialog", { name: "Chicken bucket 3 pcs" }).getByRole("button", { name: /Add to order · 26,00 €/ }).click();
  await page.locator(".nh .ord:visible, .nh .bag:visible").click();
  const cart = page.getByRole("dialog", { name: "Your order" });
  await expect(cart).toContainText("57,00 €");
  await cart.getByRole("button", { name: "Checkout" }).click();
  const co = page.getByRole("dialog", { name: "Checkout" });
  await expect(co).toContainText("Cash on delivery");
  await co.getByLabel("Address").fill("Split 21000");
  await co.getByLabel("Name").fill("Ana");
  await co.getByLabel("Phone").fill("091 111 2222");
  await co.getByRole("button", { name: "Place order" }).click();
  await expect(co).toContainText("We deliver only within Dubrovnik 20000.");
  await co.getByLabel("Address").fill("Ulica od Tabakarije 4, 20000 Dubrovnik");
  await co.getByRole("button", { name: "Place order" }).click();
  await expect(page.getByRole("dialog", { name: "Order placed" })).toBeVisible();
});

test("a saved basket keeps current dishes and drops ones no longer on the menu", async ({ page }) => {
  await page.goto("/brand/lalezar-emblem-bordo.svg");
  await page.evaluate(() => {
    localStorage.removeItem("lalezar-cart-izlog");
    localStorage.setItem("lalezar-cart", JSON.stringify([{ id: "ig-bb", q: 2, drink: "" }, { id: "dc1", q: 1, drink: "Fanta" }]));
  });
  await page.goto("/");
  await expect(page.locator(".nh .ord:visible, .nh .bag:visible")).toContainText("2");
  await page.locator(".nh .ord:visible, .nh .bag:visible").click();
  await expect(page.getByRole("dialog", { name: "Your order" })).toContainText("42,00 €");
});

test("contact: address, the week with today marked, phone, e-mail, directions and the address check", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.locator("h1")).toHaveText("Contact");
  // phones: the link sits in the burger menu; desktop: in the bar
  const burger = page.locator(".nh .burger");
  if (await burger.isVisible()) await burger.click();
  await expect(page.locator('.nh a[href="/contact"]:visible')).toHaveAttribute("aria-current", "page");
  // reachable from the header on every width, the phone included
  await expect(page.locator('.nh a[href="/contact"]:visible')).toBeVisible();
  if (await burger.isVisible()) await page.keyboard.press("Escape");
  const [hw, vw] = await page.evaluate(() => [Math.max(...[...document.querySelectorAll(".nh > *")].map((e) => e.getBoundingClientRect().right)), innerWidth]);
  expect(hw).toBeLessThanOrEqual(vw);
  await expect(page.locator(".nfind h2")).toHaveText("Visit us");
  await expect(page.locator(".nfind .addr")).toHaveText("Brsalje 10, by the Pile Gate");
  await expect(page.locator(".hours tr")).toHaveCount(7);
  await expect(page.locator(".hours tr.today")).toHaveCount(1);
  await expect(page.locator(".nfind .opennow")).toContainText(/Open now|Closed/);
  await expect(page.locator(".nfind a.tel")).toHaveAttribute("href", /^tel:/);
  await expect(page.locator(".nfind a.mail")).toHaveAttribute("href", /^mailto:/);
  await expect(page.getByRole("link", { name: "Directions" })).toHaveAttribute("href", /google/);
  await page.locator("#zip-ct").fill("Ulica od Puča 5, 20000 Dubrovnik");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.locator(".zipres")).toHaveText("✓ We deliver here");
});

test("home: words and stickers stay inside the wavy shapes and off the letters", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const problems = await page.evaluate(() => {
    const out: string[] = [];
    for (const [sel, amp] of [[".nhero .core", 18], [".bucket .core", 16]] as const) {
      const core = document.querySelector(sel)!;
      const c = core.getBoundingClientRect();
      const inset = 2 * amp * Math.min(1, core.clientWidth / 500 + 0.4) + 2; // how far the drawn waves cut in (components/New.tsx)
      const textBox = (e: Element) => {
        const r = document.createRange();
        r.selectNodeContents(e);
        return r.getBoundingClientRect();
      };
      for (const e of core.querySelectorAll(".w, h1, h2, p, .rib, .badge, .size, .b")) {
        const q = e.matches(".badge, .rib, .size, .b") ? e.getBoundingClientRect() : textBox(e);
        if (q.width && (q.left < c.left + inset - 0.5 || q.right > c.right - inset + 0.5)) out.push(`${sel} «${e.textContent!.trim().slice(0, 20)}» crosses the waves`);
      }
      const badge = core.querySelector(".badge")!.getBoundingClientRect();
      for (const t of core.querySelectorAll(".w, h1, h2, p, .rib")) {
        const q = textBox(t);
        if (!(badge.right <= q.left || badge.left >= q.right || badge.bottom <= q.top || badge.top >= q.bottom)) out.push(`${sel} sticker covers «${t.textContent!.trim().slice(0, 20)}»`);
      }
    }
    return out;
  });
  expect(problems).toEqual([]);
});

test("menu: a category chip lands its heading just under the sticky chips, in either column", async ({ page }) => {
  await page.goto("/menu");
  for (const id of ["pizzas", "desserts", "salads"]) {
    await page.locator(`.mchips a[href="#${id}"]`).click();
    await expect
      .poll(() =>
        page.evaluate((id) => {
          const chips = document.querySelector(".mchips")!.getBoundingClientRect().bottom;
          const h = document.querySelector(`#${id} h2`)!.getBoundingClientRect().top;
          return h >= chips - 1 && h < chips + 120;
        }, id),
      )
      .toBe(true);
  }
});

test("phone header: basket icon with the count, burger menu that traps the page and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "desktop keeps the bar links and the Order pill");
  await page.goto("/brand/lalezar-emblem-bordo.svg");
  await page.evaluate(() => localStorage.setItem("lalezar-cart", JSON.stringify([{ id: "ig-bb", q: 3, drink: "" }])));
  await page.goto("/contact");
  const bag = page.getByRole("button", { name: "Your order, 3 items" });
  await expect(bag).toBeVisible();
  await expect(page.locator(".nh .ord")).toBeHidden();
  const burger = page.getByRole("button", { name: "Open menu" });
  await burger.click();
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#mnav")).toBeVisible();
  await expect(page.locator("#main")).toHaveJSProperty("inert", true);
  await page.keyboard.press("Escape");
  await expect(page.locator("#mnav")).toBeHidden();
  await expect(burger).toBeFocused();
  await burger.click();
  await page.locator("#mnav").getByRole("link", { name: "Menu", exact: true }).click();
  await expect(page).toHaveURL(/\/menu$/);
  await expect(page.locator("#mnav")).toBeHidden();
  await expect(page.locator("#main")).toHaveJSProperty("inert", false);
  await bag.click();
  await expect(page.getByRole("dialog", { name: "Your order" })).toContainText("63,00 €");
});
