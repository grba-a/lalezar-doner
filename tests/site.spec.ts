import { expect, test } from "@playwright/test";
import { ORDER_URL } from "../lib/data";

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
  await expect(page.locator(".dish").filter({ has: page.locator("> b", { hasText: /^Chicken bowl/ }) })).toContainText("Price on 10.09.2026.: 14,50 €");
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
  await expect(page.locator(".mcat .disc img")).toHaveCount(58);
  // every dish photo fills the scalloped disc whole (not cut out) under an orange rim, and every one loads
  const ph = page.locator(".mcat .disc img.ph");
  await expect(ph).toHaveCount(58);
  for (const i of await ph.all()) {
    await i.scrollIntoViewIfNeeded();
    await expect.poll(() => i.evaluate((n: HTMLImageElement) => n.complete && n.naturalWidth > 0)).toBe(true);
    // masked to the scalloped shape, with the orange rim drawn right after it
    const m = await i.evaluate((n) => getComputedStyle(n).webkitMaskImage || getComputedStyle(n).maskImage);
    expect(m).toContain("scallop.svg");
    await expect(i.locator("xpath=following-sibling::*[1]")).toHaveClass(/rim/);
  }
  const spill = await page.evaluate(() =>
    [...document.querySelectorAll(".mcat .disc .nm")].flatMap((n) => {
      const d = n.parentElement!.getBoundingClientRect();
      const q = n.getBoundingClientRect();
      const ok = q.left >= d.left + d.width * 0.12 && q.right <= d.right - d.width * 0.12 && q.top >= d.top + d.height * 0.12 && q.bottom <= d.bottom - d.height * 0.12;
      return ok ? [] : [n.textContent];
    }),
  );
  expect(spill).toEqual([]);
  await expect(page.locator(".dish").filter({ has: page.locator("> b", { hasText: /^Chicken strips/ }) })).toContainText("7,50 €");
  await expect(page.locator(".dish").filter({ has: page.locator("> b", { hasText: /^Chicken strips/ }) })).toContainText("Price on 10.09.2026.: 5,50 €");
  await expect(page.locator(".dish").filter({ has: page.locator("> b", { hasText: /^Lale party box/ }) })).toContainText("132,00 €");
  await page.locator(".mchips a", { hasText: "Desserts" }).click();
  await expect(page).toHaveURL(/#desserts$/);
  await expect(page.locator("#desserts h2")).toBeInViewport();
});

test("no ordering on the site until the DISH link exists: no basket, no add buttons, no order dialogs", async ({ page }) => {
  test.skip(!!ORDER_URL, "the DISH link is set: see the next test");
  for (const path of ["/", "/menu", "/contact"]) {
    await page.goto(path);
    await expect(page.locator(".nh .bag, .nh .ord, .dish .add, .ovx")).toHaveCount(0);
    await expect(page.locator("button.dish, button.size")).toHaveCount(0);
    await expect(page.getByText(/add it to your order|Order now|Cart ·/)).toHaveCount(0);
  }
  // a dish is plain content now: clicking it opens nothing
  await page.goto("/menu");
  await page.locator(".mcat .dish").first().click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  // the calls to action lead to the menu
  await page.goto("/");
  await expect(page.locator(".nhero .bs a").first()).toHaveAttribute("href", "/menu");
  await expect(page.locator(".nft .cta a")).toHaveAttribute("href", "/menu");
});

test("once the DISH link is set, every Order button points to it", async ({ page, isMobile }) => {
  test.skip(!ORDER_URL, "no DISH link yet");
  await page.goto("/");
  await expect(page.locator(".nhero .bs a").first()).toHaveAttribute("href", ORDER_URL!);
  await expect(page.locator(".nft .cta a")).toHaveAttribute("href", ORDER_URL!);
  if (isMobile) await page.locator(".nh .burger").click();
  await expect(page.locator(".nh .ord:visible, #mnav .b.f:visible")).toHaveAttribute("href", ORDER_URL!);
  await expect(page.locator(".dish .add, .ovx")).toHaveCount(0);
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

test("phone header: logo and a burger menu that traps the page and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "desktop keeps the bar links");
  await page.goto("/contact");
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
});
