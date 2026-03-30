import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * SC-002 — representative routes (spec): home, browse, category, role, content, learning paths.
 * Uses WCAG 2.1 AA–oriented axe tags. Fails on serious/critical violations.
 *
 * Multi-theme: when dark mode is in scope, duplicate scans with theme class (US2).
 */
const REPRESENTATIVE_PATHS = [
  '/',
  '/explore',
  '/category/training-material',
  '/role/developer',
  '/content/getting-started-with-sdd',
  '/learning-paths',
];

for (const route of REPRESENTATIVE_PATHS) {
  test.describe(`a11y: ${route}`, () => {
    test('no serious or critical axe violations (WCAG 2.1 AA tags)', async ({ page }) => {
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
