import { test, expect } from '@playwright/test';

test.describe('responsive touch targets', () => {
  test('primary nav links meet 44px min height at 320px viewport', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const menu = page.getByRole('button', { name: /menu/i });
    if (await menu.isVisible()) {
      await menu.click();
    }

    const explore = page.getByRole('link', { name: 'Explore' }).first();
    await expect(explore).toBeVisible();
    const box = await explore.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(44);
  });
});
