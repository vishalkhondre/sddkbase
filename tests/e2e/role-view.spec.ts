import { test, expect } from '@playwright/test';

test.describe('Role-Based Entry Points', () => {
  test('role card navigates to role page', async ({ page }) => {
    await page.goto('/');
    const roleCard = page.locator('a[href*="/role/"]').first();
    await roleCard.click();
    await expect(page).toHaveURL(/\/role\//);
  });

  test('role page shows content grouped by type', async ({ page }) => {
    await page.goto('/role/developer');
    await expect(page.locator('text=Content for Developer')).toBeVisible();
  });
});
