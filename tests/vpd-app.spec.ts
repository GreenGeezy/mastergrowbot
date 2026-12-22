import { expect, test } from "playwright/test";

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1";
const ANDROID = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36";

test("VPD app page: tracked store links and a working live demo", async ({ page }) => {
  await page.goto("/vpd-app");
  await expect(page.locator("h1")).toHaveCount(1);
  const hrefs = await page.locator('a[data-product-id="vpd-calculator-ai"]').evaluateAll((links) => links.map((a) => (a as HTMLAnchorElement).href));
  expect(hrefs.length).toBeGreaterThan(3);
  for (const href of hrefs) {
    const url = new URL(href);
    expect(url.pathname).toContain("id6847759501");
    expect(url.searchParams.get("ct")!.length).toBeLessThanOrEqual(40);
  }
  const demo = page.locator("#try");
  await expect(demo).toContainText("Too dry for veg");
  await demo.getByRole("button", { name: /^Try/ }).click();
  await expect(demo).toContainText("In zone for veg");
});

test("All Apps offers all three apps and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/");
  const menu = page.locator("#get-app-menu");
  // Before the page is interactive the button is a plain link, so try until the menu opens.
  await expect(async () => {
    if (!(await menu.isVisible())) await page.getByRole("button", { name: "All Apps" }).click();
    await expect(menu).toBeVisible({ timeout: 500 });
  }).toPass();
  for (const path of ["https://apps.apple.com/us/app/mastergrowbot-ai", "/vpd-app", "/edibles"]) await expect(menu.locator(`a[href^="${path}"]`)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
});

for (const [name, userAgent, product] of [["iPhone", IPHONE, "VPD Calculator AI"], ["Android", ANDROID, "MasterGrowbot AI"]]) {
  test(`${name} sticky bar on the VPD calculator offers ${product}`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, userAgent, viewport: { width: 375, height: 760 } });
    const page = await context.newPage();
    await page.goto("/vpd-calculator");
    await page.evaluate(() => window.scrollTo(0, 2600));
    await expect(page.getByRole("complementary", { name: `Download ${product}` })).toBeVisible();
    await context.close();
  });
}

// The header button must stay a direct store link. When it pointed at a page section, iPhone installs from the site dropped.
for (const [name, userAgent, width, store] of [
  ["iPhone", IPHONE, 375, "apps.apple.com/us/app/mastergrowbot-ai-grow-cannabis/id6752221060?pt=127859278&ct=web_nav"],
  ["Android", ANDROID, 375, "play.google.com/store/apps/details?id=com.mastergrowbot.app"],
  ["desktop", undefined, 1366, "apps.apple.com/us/app/mastergrowbot-ai-grow-cannabis/id6752221060?pt=127859278&ct=web_nav"],
] as const) {
  for (const path of ["/", "/grow-guides/best-ai-cannabis-growing-apps-2026", "/cannabis-symptom-checker"]) {
    test(`${name} header button on ${path} opens the store in one tap`, async ({ browser, baseURL }) => {
      const context = await browser.newContext({ baseURL, viewport: { width, height: 760 }, ...(userAgent ? { userAgent } : {}) });
      const page = await context.newPage();
      await page.goto(path);
      const button = page.locator("nav").getByRole("link", { name: "Try MasterGrowbot AI free" }).filter({ visible: true });
      await expect(button).toHaveCount(1);
      await expect.poll(() => button.getAttribute("href")).toContain(store);
      await context.close();
    });
  }
}
