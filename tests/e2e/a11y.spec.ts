import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ROUTES = [
  '/',
  '/explore',
  '/content/B15-sdd-overview',
  '/learning-paths',
  '/learning-paths/developer-onboarding',
  '/roadmap',
  '/resources',
  '/about',
];

for (const route of ROUTES) {
  test.describe(`portal a11y: ${route}`, () => {
    test('no serious or critical axe violations', async ({ page }) => {
      await page.goto(route, { waitUntil: 'networkidle' });
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag21aa'])
        .analyze();
      const blocking = results.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical'
      );
      expect(
        blocking,
        JSON.stringify(
          blocking.map((v) => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })),
          null,
          2
        )
      ).toEqual([]);
    });
  });
}
