import { test, expect } from '@playwright/test';

test.describe('Portal Rebrand', () => {
  test('home page title reads Spec-Driven Development Hub', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Spec-Driven Development Hub/);
  });

  test('navigation bar shows Spec-Driven Development Hub', async ({ page }) => {
    await page.goto('/');
    const navTitle = page.locator('header a').first();
    await expect(navTitle).toContainText('Spec-Driven Development Hub');
  });

  test('footer shows Spec-Driven Development Hub', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    await expect(footer).toContainText('Spec-Driven Development Hub');
  });
});
