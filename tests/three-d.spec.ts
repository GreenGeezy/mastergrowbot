import { test, expect } from 'playwright/test';

test('kit explorer lists only what ships with each size and links to its checkout', async ({ page }) => {
  await page.goto('/grow-tech');
  const kit = page.locator('.d3-kit');
  await expect(kit.getByText('32W panel')).toBeVisible();
  await expect(kit.getByText('Speed controller')).toHaveCount(0);
  await expect(kit.locator('a.gs-cta')).toHaveAttribute('href', '/grow-tech/checkout/alphagrow-kit-2x2');
  await kit.getByRole('radio', { name: '4×4 ft' }).click();
  await expect(kit.getByText('100W panel, dimmable')).toBeVisible();
  await expect(kit.getByText('Speed controller')).toBeVisible();
  await expect(kit.locator('a.gs-cta')).toHaveAttribute('href', '/grow-tech/checkout/alphagrow-kit-4x4');
  await expect(kit.getByText('Plants, pots and soil are not included.')).toBeVisible();
});

test('symptom checker plant describes what the visitor picked', async ({ page }) => {
  await page.goto('/cannabis-symptom-checker');
  const plant = page.locator('.d3-check .d3');
  await expect(plant).toHaveAttribute('aria-label', /healthy green leaves/);
  await page.getByRole('button', { name: 'Drooping or wilting' }).click();
  await expect(plant).toHaveAttribute('aria-label', /drooping or wilting/);
});

test('pages still show the plant when 3D is unavailable', async ({ page }) => {
  await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; });
  await page.goto('/');
  const finale = page.locator('#download .d3-finale');
  await finale.scrollIntoViewIfNeeded();
  await expect(finale.locator('.d3-poster')).toBeVisible();
  await expect(finale.locator('.d3')).not.toHaveClass(/is-live/);
  await expect(page.locator('#download').getByRole('link', { name: /Try it free on iPhone/ })).toBeVisible();
});
