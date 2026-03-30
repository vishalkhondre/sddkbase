import { test, expect } from '@playwright/test';

/**
 * Lightweight runtime guard: loaded document should not reference external script origins.
 * Full HTML corpus scan remains `npm run check:third-party` on `out/`.
 */
test('home page has no external script src in serialized HTML', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const html = await page.content();
  expect(html).not.toMatch(/src\s*=\s*["']https?:\/\//i);
});
