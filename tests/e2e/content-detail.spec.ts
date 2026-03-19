import { test, expect } from '@playwright/test';

test.describe('Content Detail', () => {
  test('content detail page shows article', async ({ page }) => {
    await page.goto('/content/getting-started-with-sdd');
    await expect(page.locator('article')).toBeVisible();
    await expect(page.locator('text=Getting Started with Spec-Driven Development')).toBeVisible();
  });

  test('content detail page shows breadcrumbs', async ({ page }) => {
    await page.goto('/content/getting-started-with-sdd');
    await expect(page.locator('nav[aria-label="Breadcrumb"]')).toBeVisible();
  });

  test('content detail page shows tags', async ({ page }) => {
    await page.goto('/content/getting-started-with-sdd');
    await expect(page.locator('text=speckit')).toBeVisible();
  });

  test('content detail page shows related content', async ({ page }) => {
    await page.goto('/content/ai-accelerated-sdlc');
    // This item has relatedSlugs pointing to getting-started-with-sdd
    await expect(page.locator('text=Related Content')).toBeVisible();
  });
});
