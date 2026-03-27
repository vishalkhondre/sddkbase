import { test, expect } from '@playwright/test';

test.describe('Rich Content Formatting', () => {
  test('rich formatting demo page renders key elements', async ({ page }) => {
    await page.goto('/content/rich-formatting-demo');

    // Verify heading elements exist
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('h2').first()).toBeVisible();

    // Verify a code block (pre element) exists
    await expect(page.locator('pre').first()).toBeVisible();

    // Verify a table element exists
    await expect(page.locator('table').first()).toBeVisible();
  });

  test('rich formatting demo page shows article title', async ({ page }) => {
    await page.goto('/content/rich-formatting-demo');
    await expect(page.locator('text=Rich Formatting Demo')).toBeVisible();
  });

  test('rich formatting demo page shows metadata', async ({ page }) => {
    await page.goto('/content/rich-formatting-demo');
    await expect(page.locator('article')).toBeVisible();
    await expect(page.locator('text=SDD Team')).toBeVisible();
  });
});
