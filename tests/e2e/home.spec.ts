import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('displays SDD introduction section', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=Spec-Driven Development')).toBeVisible();
  });

  test('displays category cards', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=Browse by Category')).toBeVisible();
  });

  test('displays role-based entry points', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=Find Content for Your Role')).toBeVisible();
    await expect(page.locator('text=Developer')).toBeVisible();
  });

  test('category card links to category page', async ({ page }) => {
    await page.goto('/');
    const categoryLink = page.locator('a[href*="/category/"]').first();
    await categoryLink.click();
    await expect(page).toHaveURL(/\/category\//);
  });

  test('content card links to detail page', async ({ page }) => {
    await page.goto('/');
    const contentLink = page.locator('a[href*="/content/"]').first();
    if (await contentLink.isVisible()) {
      await contentLink.click();
      await expect(page).toHaveURL(/\/content\//);
      await expect(page.locator('article')).toBeVisible();
    }
  });
});
