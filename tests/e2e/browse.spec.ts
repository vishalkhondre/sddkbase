import { test, expect } from '@playwright/test';

test.describe('Legacy browse → Explore', () => {
  test('redirects /browse to Explore', async ({ page }) => {
    await page.goto('/browse');
    await page.waitForURL(/\/explore/);
    await expect(page.getByRole('heading', { name: 'Explore' })).toBeVisible();
  });
});
