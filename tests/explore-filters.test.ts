import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { filterExploreItems } from '@/lib/explore-filters';
import type { CatalogBundle } from '@/lib/catalog/load-config';
import type { ContentItemRecord } from '@/lib/schemas/content-item';
import { contentItemSchema } from '@/lib/schemas/content-item';
import type { ExploreState } from '@/lib/explore-url';

const fixtureDir = path.join(process.cwd(), 'tests/fixtures/engineering-excellence');

function loadFixture(): { items: ContentItemRecord[]; bundle: CatalogBundle } {
  const rawItems = JSON.parse(fs.readFileSync(path.join(fixtureDir, 'content-items.json'), 'utf-8'));
  const items = rawItems.map((x: unknown) => contentItemSchema.parse(x));
  const bundle = JSON.parse(
    fs.readFileSync(path.join(fixtureDir, 'catalog-bundle.json'), 'utf-8')
  ) as CatalogBundle;
  return { items, bundle };
}

const base: ExploreState = {
  category: [],
  role: [],
  phase: null,
  branch: null,
  domain: null,
  format: [],
  status: 'all',
  q: '',
  sort: 'newest',
};

function slugs(state: ExploreState, items: ContentItemRecord[], bundle: CatalogBundle) {
  return filterExploreItems(items, state, bundle)
    .map((i) => i.slug)
    .sort();
}

describe('filterExploreItems', () => {
  const { items, bundle } = loadFixture();

  it('returns all slugs for empty filters', () => {
    expect(slugs(base, items, bundle)).toEqual(
      ['B01-fixture-dev-training', 'B02-fixture-sop-all', 'B03-fixture-qa-diagram'].sort()
    );
  });

  it('filters by category', () => {
    expect(slugs({ ...base, category: ['diagram'] }, items, bundle)).toEqual([
      'B03-fixture-qa-diagram',
    ]);
  });

  it('filters by role including all-roles expansion', () => {
    expect(slugs({ ...base, role: ['qa'] }, items, bundle).sort()).toEqual(
      ['B02-fixture-sop-all', 'B03-fixture-qa-diagram'].sort()
    );
  });

  it('filters by phase', () => {
    expect(slugs({ ...base, phase: 1 }, items, bundle)).toEqual(['B02-fixture-sop-all']);
  });

  it('filters by branch', () => {
    expect(slugs({ ...base, branch: 15 }, items, bundle)).toEqual(['B03-fixture-qa-diagram']);
  });

  it('filters by domain (branch membership)', () => {
    expect(slugs({ ...base, domain: 'dom-b' }, items, bundle)).toEqual(['B03-fixture-qa-diagram']);
  });

  it('filters by format', () => {
    expect(slugs({ ...base, format: ['html'] }, items, bundle)).toEqual(['B02-fixture-sop-all']);
  });

  it('filters by status published', () => {
    expect(slugs({ ...base, status: 'published' }, items, bundle).sort()).toEqual(
      ['B01-fixture-dev-training', 'B03-fixture-qa-diagram'].sort()
    );
  });

  it('filters combination category + published', () => {
    expect(
      slugs({ ...base, category: ['diagram'], status: 'published' }, items, bundle)
    ).toEqual(['B03-fixture-qa-diagram']);
  });
});
