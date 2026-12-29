import { expect, test } from 'playwright/test';

test('homepage hero moves on a computer and a phone, and can be paused', async ({ browser }) => {
  for (const viewport of [{ width: 1366, height: 700 }, { width: 390, height: 844 }]) {
    const page = await browser.newPage({ viewport }); await page.goto('/');
    const hero = page.locator('.mg-hero-stage .cinema-scene');
    // Live photo where the browser has a GPU, otherwise the video clip. Never a frozen hero with an empty button.
    await expect(hero.locator('button')).toHaveAttribute('aria-label', 'Pause background motion', { timeout: 10000 });
    const moving = () => hero.evaluate(async el => {
      const src = (el.querySelector('video') ?? el.querySelector('canvas')) as HTMLVideoElement | HTMLCanvasElement; const c = document.createElement('canvas'); c.width = 160; c.height = 90; const g = c.getContext('2d', { willReadFrequently: true })!;
      const grab = () => new Promise<Uint8ClampedArray>(r => requestAnimationFrame(() => { g.drawImage(src, 0, 0, 160, 90); r(g.getImageData(0, 0, 160, 90).data); }));
      if (src instanceof HTMLVideoElement) { const t = src.currentTime; await new Promise(r => setTimeout(r, 900)); return src.currentTime !== t; }
      const a = await grab(); await new Promise(r => setTimeout(r, 1200)); const b = await grab(); return a.some((v, i) => Math.abs(v - b[i]) > 12);
    });
    await expect.poll(moving, { timeout: 12000 }).toBe(true);
    await hero.locator('button').click(); await expect(hero.locator('button')).toHaveAttribute('aria-label', 'Play background motion');
    await page.close();
  }
});

test('homepage hero tells the whole story, from sick plants to healthy ones', async ({ page }) => {
  test.setTimeout(60000); await page.setViewportSize({ width: 1366, height: 768 }); await page.goto('/'); const card = page.locator('.mg-story');
  await expect(card).toHaveAttribute('data-stage', 'diagnosis', { timeout: 25000 }); await expect(card).toContainText('Cal-Mag deficiency'); await expect(card).toContainText('Example'); await expect(card.locator('[data-health]')).toHaveText('55');
  await expect(card).toHaveAttribute('data-stage', 'plan', { timeout: 8000 }); await expect(card).toContainText('Check and adjust pH');
  await expect(card).toHaveAttribute('data-stage', 'thriving', { timeout: 12000 }); await expect(card.locator('[data-health]')).toHaveText('95');
});

test('homepage headline is never cut off', async ({ page }) => {
  await page.goto('/'); await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('#hero-title')).toHaveText('Catch plant problems before they cost your harvest');
  for (const width of [320, 390, 768, 1024, 1280, 1366, 1520, 1920]) {
    await page.setViewportSize({ width, height: 760 });
    const fit = await page.locator('#hero-title em').evaluate(el => { const r = document.createRange(); r.selectNodeContents(el); return { text: r.getBoundingClientRect().right, box: el.getBoundingClientRect().right, page: innerWidth }; });
    expect(fit.text, `painted at ${width}px`).toBeLessThanOrEqual(fit.box + 1); expect(fit.text, `on screen at ${width}px`).toBeLessThanOrEqual(fit.page);
  }
});

test('edibles hero shows three phones and a working download code', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 760 }); await page.goto('/edibles');
  const screens = page.locator('.ik-phone img'); await expect(screens).toHaveCount(3);
  for (let i = 0; i < 3; i++) { await expect.poll(() => screens.nth(i).evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(300); expect(await screens.nth(i).evaluate(el => el.style.backgroundImage)).toContain('data:image/webp'); }
  await expect(page.locator('.ik-chip-a b')).toHaveText('1.25mg', { timeout: 8000 });
  await expect(page.locator('.ik-hero .ik-hero-qr img')).toBeVisible();
});

test('no expired book promotion is advertised', async ({ page }) => {
  for (const path of ['/books', '/edibles']) { await page.goto(path); await expect(page.locator('body')).not.toContainText(/Dec 1[46]|Free Kindle/i); }
});
