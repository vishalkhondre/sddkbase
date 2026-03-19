import { test, expect } from '@playwright/test';

test.describe('Browse and Filter', () => {
  test('displays all content on browse page', async ({ page }) => {
    await page.goto('/browse');
    await expect(page.locator('text=Browse All Content')).toBeVisible();
  });

  test('search filters results', async ({ page }) => {
    await page.goto('/browse');
    const searchInput = page.getByPlaceholder('Search content...');
    await searchInput.fill('SDD');
    await expect(page.locator('text=results')).toBeVisible();
  });

  test('URL updates with search query', async ({ page }) => {
    await page.goto('/browse');
    const searchInput = page.getByPlaceholder('Search content...');
    await searchInput.fill('constitution');
    await page.waitForURL(/q=constitution/);
  });

  test('empty results show message', async ({ page }) => {
    await page.goto('/browse?q=xyznonexistent');
    await expect(page.locator('text=No results found')).toBeVisible();
  });
});
