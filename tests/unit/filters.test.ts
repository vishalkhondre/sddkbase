import { describe, it, expect } from 'vitest';
import { applyFilters, hasActiveFilters, emptyFilters } from '@/lib/filters';
import type { ContentItemMeta } from '@/types/content';

const mockItems: ContentItemMeta[] = [
  {
    slug: 'item-1',
    title: 'Item 1',
    summary: 'Summary 1',
    tags: ['speckit', 'agile'],
    roles: ['developer'],
    tools: ['speckit'],
    contentType: 'blog',
    status: 'published',
    lastUpdated: '2026-03-19',
    author: 'Author',
    filePath: 'content/blogs/item-1.md',
  },
  {
    slug: 'item-2',
    title: 'Item 2',
    summary: 'Summary 2',
    tags: ['qa', 'testing'],
    roles: ['qa'],
    tools: ['cursor-ai'],
    contentType: 'sop',
    status: 'published',
    lastUpdated: '2026-03-18',
    author: 'Author',
    filePath: 'content/sops/item-2.md',
  },
  {
    slug: 'item-3',
    title: 'Item 3',
    summary: 'Summary 3',
    tags: ['speckit'],
    roles: ['developer', 'qa'],
    tools: ['speckit'],
    contentType: 'training-material',
    status: 'published',
    lastUpdated: '2026-03-17',
    author: 'Author',
    journeyStage: 'getting-started',
    filePath: 'content/training/item-3.md',
  },
];

describe('Filter Logic', () => {
  it('returns all items with empty filters', () => {
    const result = applyFilters(mockItems, emptyFilters);
    expect(result).toHaveLength(3);
  });

  it('filters by single role', () => {
    const result = applyFilters(mockItems, { ...emptyFilters, role: ['qa'] });
    expect(result).toHaveLength(2);
    expect(result.map((i) => i.slug)).toContain('item-2');
    expect(result.map((i) => i.slug)).toContain('item-3');
  });

  it('applies OR within same category', () => {
    const result = applyFilters(mockItems, {
      ...emptyFilters,
      contentType: ['blog', 'sop'],
    });
    expect(result).toHaveLength(2);
  });

  it('applies AND across categories', () => {
    const result = applyFilters(mockItems, {
      ...emptyFilters,
      role: ['developer'],
      tool: ['speckit'],
    });
    expect(result).toHaveLength(2);
    expect(result.map((i) => i.slug)).toContain('item-1');
    expect(result.map((i) => i.slug)).toContain('item-3');
  });

  it('filters by journey stage', () => {
    const result = applyFilters(mockItems, {
      ...emptyFilters,
      journeyStage: ['getting-started'],
    });
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe('item-3');
  });

  it('filters by tag', () => {
    const result = applyFilters(mockItems, {
      ...emptyFilters,
      tag: ['speckit'],
    });
    expect(result).toHaveLength(2);
  });
});

describe('hasActiveFilters', () => {
  it('returns false for empty filters', () => {
    expect(hasActiveFilters(emptyFilters)).toBe(false);
  });

  it('returns true when any filter is set', () => {
    expect(hasActiveFilters({ ...emptyFilters, role: ['developer'] })).toBe(true);
  });
});
