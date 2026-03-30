import { test, expect } from '@playwright/test';

test.describe('Learning Paths', () => {
  test('learning paths index page loads', async ({ page }) => {
    await page.goto('/learning-paths');
    await expect(page.locator('text=Learning Paths')).toBeVisible();
  });

  test('role path renders stages', async ({ page }) => {
    await page.goto('/learning-paths/developer-onboarding');
    await expect(page.getByRole('heading', { name: /Developer Onboarding/i })).toBeVisible();
    await expect(page.getByText('Start here')).toBeVisible();
  });
});
