/**
 * Requires `npx playwright install` (and working TLS to download browsers).
 * Stepper behaviour is also covered by `tests/unit/spec-to-code-journey.test.ts`.
 */
import { test, expect } from '@playwright/test';

test.describe('Interactive HTML slides (catalog)', () => {
  test('B15-spec-to-code-slides embeds iframe and stepper reaches stage 8', async ({ page }) => {
    await page.goto('/content/B15-spec-to-code-slides');

    await expect(page.getByRole('link', { name: 'View Full Screen' })).toBeVisible();

    const frame = page.frameLocator(
      'iframe[title="Spec-to-Code Journey — Interactive Walkthrough"]'
    );
    await expect(frame.locator('#stepCounter')).toHaveText('1 of 8');

    for (let step = 2; step <= 8; step += 1) {
      await frame.locator('#nextBtn').click();
      await expect(frame.locator('#stepCounter')).toHaveText(`${step} of 8`);
    }
  });
});
