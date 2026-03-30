import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { computeCounts } from '@/lib/catalog/computed-counts';
import type { CatalogBundle } from '@/lib/catalog/load-config';
import type { ContentItemRecord } from '@/lib/schemas/content-item';
import { contentItemSchema } from '@/lib/schemas/content-item';

const fixtureDir = path.join(process.cwd(), 'tests/fixtures/engineering-excellence');

function loadFixture(): { items: ContentItemRecord[]; bundle: CatalogBundle } {
  const rawItems = JSON.parse(fs.readFileSync(path.join(fixtureDir, 'content-items.json'), 'utf-8'));
  const items = rawItems.map((x: unknown) => contentItemSchema.parse(x));
  const bundle = JSON.parse(
    fs.readFileSync(path.join(fixtureDir, 'catalog-bundle.json'), 'utf-8')
  ) as CatalogBundle;
  return { items, bundle };
}

describe('computeCounts (golden fixture)', () => {
  it('matches expected category, role, phase, domain, branch, overall', () => {
    const { items, bundle } = loadFixture();
    const c = computeCounts(items, bundle);

    expect(c.byCategory).toEqual({
      'training-material': 1,
      sop: 0,
      diagram: 1,
    });

    expect(c.byRole.developer).toBe(2);
    expect(c.byRole.qa).toBe(1);

    expect(c.byPhase[1]).toEqual({ total: 1, published: 0 });
    expect(c.byPhase[2]).toEqual({ total: 2, published: 2 });

    expect(c.byDomain['dom-a']).toBe(1);
    expect(c.byDomain['dom-b']).toBe(1);

    expect(c.byBranch[1]).toBe(1);
    expect(c.byBranch[2] ?? 0).toBe(0);
    expect(c.byBranch[15]).toBe(1);

    expect(c.overall).toEqual({ total: 3, published: 2 });
  });
});
