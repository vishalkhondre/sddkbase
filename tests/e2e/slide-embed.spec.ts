import { test, expect } from '@playwright/test';

test.describe('Slide Content Type', () => {
  test('slide detail page shows iframe embed', async ({ page }) => {
    await page.goto('/content/sample-presentation');
    const iframe = page.locator('iframe');
    await expect(iframe).toBeVisible();
    await expect(iframe).toHaveAttribute('src', '/assets/slides/sample-slides.html');
  });

  test('slide detail page has Open Presentation button', async ({ page }) => {
    await page.goto('/content/sample-presentation');
    const button = page.getByText('Open Presentation');
    await expect(button).toBeVisible();
    const link = page.locator('a', { hasText: 'Open Presentation' });
    await expect(link).toHaveAttribute('target', '_blank');
  });
});
