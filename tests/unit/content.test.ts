import { describe, it, expect } from 'vitest';

describe('Content Loading', () => {
  describe('slug derivation', () => {
    it('derives slug from filename without extension', () => {
      const filename = 'getting-started.md';
      const slug = filename.replace(/\.md$/, '');
      expect(slug).toBe('getting-started');
    });

    it('handles filenames with multiple dots', () => {
      const filename = 'guide.v2.md';
      const slug = filename.replace(/\.md$/, '');
      expect(slug).toBe('guide.v2');
    });
  });

  describe('sort order', () => {
    it('sorts items by lastUpdated descending', () => {
      const items = [
        { lastUpdated: '2026-01-01' },
        { lastUpdated: '2026-03-15' },
        { lastUpdated: '2026-02-10' },
      ];
      const sorted = [...items].sort(
        (a, b) =>
          new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
      );
      expect(sorted[0].lastUpdated).toBe('2026-03-15');
      expect(sorted[1].lastUpdated).toBe('2026-02-10');
      expect(sorted[2].lastUpdated).toBe('2026-01-01');
    });
  });

  describe('draft exclusion', () => {
    it('filters out items with status draft', () => {
      const items = [
        { status: 'published', title: 'A' },
        { status: 'draft', title: 'B' },
        { status: 'published', title: 'C' },
      ];
      const published = items.filter((i) => i.status === 'published');
      expect(published).toHaveLength(2);
      expect(published.map((i) => i.title)).toEqual(['A', 'C']);
    });
  });
});
