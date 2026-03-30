import { describe, expect, it } from 'vitest';
import { buildInfoMapPageModel } from '@/lib/info-map/build-info-map-view';
import type { InfoMapConfig } from '@/lib/schemas/info-map';
import type { ContentItemRecord } from '@/lib/schemas/content-item';
import type { CatalogBundle } from '@/lib/catalog/load-config';

const minimalBundle = {
  categories: [
    { slug: 'knowledge-base', name: 'Knowledge Base', order: 1 },
    { slug: 'cheat-sheet', name: 'Cheat Sheet', order: 2 },
  ],
} as unknown as CatalogBundle;

const tinyConfig: InfoMapConfig = {
  domains: [
    {
      slug: 'd1',
      name: 'Domain One',
      color: '#000',
      phase: 1,
      branches: [
        {
          number: 1,
          name: 'Branch A',
          groups: [
            {
              name: 'Group',
              items: [
                { slug: 'B01-a', title: 'A', category: 'knowledge-base' },
                { slug: 'B01-b', title: 'B', category: 'cheat-sheet' },
              ],
            },
          ],
          items: [{ slug: 'B01-c', title: 'C', category: 'knowledge-base' }],
        },
      ],
    },
  ],
};

function item(partial: Partial<ContentItemRecord> & Pick<ContentItemRecord, 'slug'>): ContentItemRecord {
  return {
    title: 'T',
    slug: partial.slug,
    description: 'D',
    category: 'knowledge-base',
    roles: ['developer'],
    branch: 1,
    phase: 1,
    format: 'docx',
    file: 'content/x.docx',
    status: 'published',
    date_published: '2026-01-01',
    ...partial,
  };
}

describe('buildInfoMapPageModel', () => {
  it('counts totals and published from catalog', () => {
    const catalog = [
      item({ slug: 'B01-a', status: 'published', date_published: '2026-02-01' }),
      item({ slug: 'B01-b', status: 'coming-soon' }),
      item({ slug: 'B01-c', status: 'published', date_published: '2026-01-15' }),
    ];
    const m = buildInfoMapPageModel(tinyConfig, minimalBundle, catalog);
    expect(m.stats.total).toBe(3);
    expect(m.stats.published).toBe(2);
    expect(m.stats.remaining).toBe(1);
    expect(m.domains[0].published).toBe(2);
    expect(m.domains[0].total).toBe(3);
    expect(m.domains[0].branches[0].published).toBe(2);
    expect(m.domains[0].branches[0].total).toBe(3);
  });

  it('picks default expanded domain from latest date_published', () => {
    const catalog = [
      item({ slug: 'B01-a', status: 'published', date_published: '2026-01-01' }),
      item({ slug: 'B01-b', status: 'published', date_published: '2026-06-01' }),
      item({ slug: 'B01-c', status: 'published', date_published: '2026-03-01' }),
    ];
    const m = buildInfoMapPageModel(tinyConfig, minimalBundle, catalog);
    expect(m.defaultExpandedDomainSlug).toBe('d1');
  });

  it('returns null default when nothing published in map', () => {
    const catalog = [item({ slug: 'B01-other', status: 'published', date_published: '2026-12-01' })];
    const m = buildInfoMapPageModel(tinyConfig, minimalBundle, catalog);
    expect(m.defaultExpandedDomainSlug).toBeNull();
  });
});
