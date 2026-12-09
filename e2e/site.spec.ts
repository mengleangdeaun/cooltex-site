import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { films, span } from "../content/films";
import { locales, paths } from "../content/site";

const ORIGIN = "https://www.cooltexfilms.com";
const routes = locales.flatMap((l) => paths.map((p) => `/${l}${p}`));

for (const route of routes) {
  test(`${route}: SEO head, JSON-LD, a11y, no console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));

    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    const headers = res!.headers();
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["strict-transport-security"]).toContain("max-age=");
    expect(headers["x-content-type-options"]).toBe("nosniff");

    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `${ORIGIN}${route}`);
    for (const l of [...locales, "x-default"]) {
      await expect(page.locator(`link[rel="alternate"][hreflang="${l}"]`)).toHaveCount(1);
    }
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute("content", "Cooltex Cambodia");

    const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
    const types = ld.map((block) => JSON.parse(block)).flatMap((j) => (j["@graph"] ?? [j]).map((n: { "@type": unknown }) => n["@type"]));
    // Exactly one WebSite node per page: duplicates would send Google mixed site-name signals.
    expect(types.filter((t) => t === "WebSite")).toHaveLength(1);

    // Render off-screen sections (content-visibility: auto) so axe can measure their contrast.
    await page.addStyleTag({ content: "main > section { content-visibility: visible !important }" });
    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("root: Khmer browsers redirect to /km, everyone else (incl. Googlebot) gets the English home with WebSite JSON-LD", async ({ request }) => {
  const go = (al: string) => request.get("/", { headers: { "accept-language": al }, maxRedirects: 0 });
  const km = await go("km-KH,km;q=0.9");
  expect(km.status()).toBe(307);
  expect(km.headers().location).toMatch(/\/km$/);
  for (const al of ["en-US,km;q=0.9", "fr-FR,de;q=0.9", ""]) {
    const res = await go(al);
    expect(res.status(), al).toBe(200);
    const html = await res.text();
    expect(html).toContain('"@type":"WebSite"');
    expect(html).toContain('"name":"Cooltex Cambodia"');
  }
});

test("unknown locale, page return 404", async ({ request }) => {
  for (const p of ["/xx", "/en/nope", "/km/films/nope"]) expect((await request.get(p)).status()).toBe(404);
});

test("llms.txt, sitemap and robots are served", async ({ request }) => {
  expect((await request.get("/llms.txt")).status()).toBe(200);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.match(/<url>/g)).toHaveLength(routes.length);
  expect(await (await request.get("/robots.txt")).text()).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`);
});

test("comparison table lists every film series with its UV and IR", async ({ page }) => {
  await page.goto("/en/films");
  const rows = page.locator("#compare tbody tr");
  await expect(rows).toHaveCount(films.length);
  for (const [i, f] of films.entries()) {
    await expect(rows.nth(i).locator("th")).toContainText(f.model);
    await expect(rows.nth(i)).toContainText(`${f.uv}%`);
    await expect(rows.nth(i)).toContainText(`${span(f.ir)}%`);
  }
});

test("FAQ accordion opens one answer at a time", async ({ page }) => {
  await page.goto("/en/faq");
  const items = page.locator("details");
  await expect(items.first()).toHaveAttribute("open", "");
  await items.nth(2).locator("summary").click();
  await expect(items.nth(2)).toHaveAttribute("open", "");
  await expect(items.first()).not.toHaveAttribute("open");
});

test("mobile: menu opens and closes after navigating; Call / Telegram bar is visible", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/en");
  await expect(page.locator('body > div.fixed a[href^="tel:"]')).toBeVisible();
  // Open the menu on each page in turn: after client navigation the previous route stays mounted
  // (hidden), so each button must open its own page's popover.
  for (const [link, url] of [["Compare films", /\/en\/films$/], ["FAQ", /\/en\/faq$/]] as const) {
    const button = page.getByRole("button", { name: "Menu" }).locator("visible=true");
    const menu = page.locator(`[id="${await button.getAttribute("popovertarget")}"]`);
    await expect(menu).toBeHidden();
    await button.click();
    await expect(menu).toBeVisible();
    await menu.getByRole("link", { name: link }).click();
    await expect(page).toHaveURL(url);
    await expect(menu).toBeHidden();
  }
  // Header must not overflow the phone width.
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test("language switch keeps the current page", async ({ page }) => {
  await page.goto("/en/sound-deadening");
  await page.getByRole("link", { name: /Khmer/ }).click();
  await expect(page).toHaveURL(/\/km\/sound-deadening$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "km");
});

// Launch gate: remove `.fixme` once content/site.ts, en.ts and km.ts have the real business details.
test.fixme("no placeholder content left", async ({ request }) => {
  for (const r of routes) {
    const html = await (await request.get(r)).text();
    expect(html, r).not.toMatch(/\[[A-Z][A-Z ]+\]/);
  }
});
