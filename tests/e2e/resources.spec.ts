import { test, expect } from '@playwright/test';

test.describe('External Resources', () => {
  test('nav shows Resources and lists three external links', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('header').getByRole('link', { name: 'Resources' }).first()).toHaveAttribute(
      'href',
      '/resources'
    );
    await expect(page.locator('header').getByRole('link', { name: 'Search' })).toHaveCount(0);

    await page.goto('/resources');
    await expect(page.getByRole('heading', { name: 'External Resources' })).toBeVisible();

    const speckit = page.getByRole('link', { name: /GitHub SpecKit Documentation/i });
    await expect(speckit).toHaveAttribute('href', 'https://github.github.com/spec-kit/index.html');
    await expect(speckit).toHaveAttribute('target', '_blank');

    const cursor = page.getByRole('link', { name: /Cursor AI Documentation/i });
    await expect(cursor).toHaveAttribute('href', 'https://cursor.com/docs');

    const template = page.getByRole('link', { name: /Full-Stack AI Agent Template/i });
    await expect(template).toHaveAttribute(
      'href',
      'https://vstorm-co.github.io/full-stack-ai-agent-template/'
    );
  });
});
