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
  test.setTimeout(60000); await page.setViewportSize({ width: 1366, height: 768 }); await page.goto('/'); const phone = page.locator('.mg-phone'), step = phone.locator('.mg-phone-step');
  for (const [stage, words, report] of [['scan', 'AI checks your plant', ''], ['diagnosis', 'See what’s wrong', 'sick'], ['plan', 'Get steps to fix it', 'sick'], ['thriving', 'Healthy again', 'healthy']]) {
    await expect(phone).toHaveAttribute('data-stage', stage, { timeout: 25000 }); await expect(step).toContainText(words); await expect(step).toContainText('Example');
    if (report) await expect.poll(() => phone.locator(`.is-${report} .mg-phone-page`).evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(300);
  }
});

test('homepage phone never covers the words or the download buttons', async ({ page }) => {
  await page.goto('/'); await page.locator('.mg-phone').waitFor({ timeout: 25000 });
  for (const [width, height] of [[360, 640], [390, 844], [820, 1180], [1024, 768], [1200, 760], [1280, 720], [1366, 768], [1536, 730], [1440, 900], [1920, 950]]) {
    await page.setViewportSize({ width, height }); await page.waitForTimeout(400);
    const clash = await page.evaluate(() => { const p = document.querySelector('.mg-phone')!.getBoundingClientRect(); const words = (el: Element) => { const r = document.createRange(); r.selectNodeContents(el); return r.getBoundingClientRect(); };
      return ['#hero-title', '.mg-hero-lede', ...['1', '2'].map(n => `.mg-hero .premium-button:nth-child(${n})`)].filter(s => { const el = document.querySelector(s)!, r = s.includes('button') ? el.getBoundingClientRect() : words(el); return r.right > p.left && r.left < p.right && r.bottom > p.top && r.top < p.bottom; }); });
    expect(clash, `${width}x${height}`).toEqual([]);
  }
});

test('homepage headline stays on two lines on every phone, and the phone picture is there before the scene moves', async ({ page }) => {
  await page.route('**/photoScene*', r => r.abort()); await page.setViewportSize({ width: 390, height: 844 }); await page.goto('/'); await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.mg-phone')).toBeVisible({ timeout: 10000 });
  for (const width of [360, 375, 390, 412, 430]) { await page.setViewportSize({ width, height: 800 }); const lines = await page.locator('#hero-title').evaluate(el => Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight))); expect(lines, `${width}px`).toBe(2); }
});

test('homepage headline is never cut off', async ({ page }) => {
  await page.goto('/'); await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('#hero-title')).toHaveText('Spot problems early. Grow with confidence.');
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
