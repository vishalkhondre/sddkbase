import { test, expect } from '@playwright/test';

test.describe('Learning Paths', () => {
  test('learning paths index page loads', async ({ page }) => {
    await page.goto('/learning-paths');
    await expect(page.locator('text=Learning Paths')).toBeVisible();
  });
});
