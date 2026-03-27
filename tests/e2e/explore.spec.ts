import { test, expect } from '@playwright/test';

test.describe('Explore', () => {
  test('loads and shows catalog grid', async ({ page }) => {
    await page.goto('/explore', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: 'Explore' })).toBeVisible();
    await expect(page.getByLabel('Search')).toBeVisible();
  });

  test('search updates results (SC-010 smoke)', async ({ page }) => {
    await page.goto('/explore', { waitUntil: 'networkidle' });
    const t0 = Date.now();
    await page.getByLabel('Search').fill('api');
    await expect(page.locator('a[href^="/content/"]').first()).toBeVisible({ timeout: 2000 });
    expect(Date.now() - t0).toBeLessThan(1000);
  });
});
