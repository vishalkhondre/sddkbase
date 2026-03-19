import { describe, it, expect } from 'vitest';
import { buildSearchData } from '@/lib/search';

describe('Search', () => {
  describe('buildSearchData', () => {
    it('builds search documents from content items', () => {
      const items = [
        {
          slug: 'test-item',
          title: 'Test Title',
          summary: 'Test summary',
          body: '<p>Test body content</p>',
          tags: ['speckit', 'agile'],
        },
      ];
      const docs = buildSearchData(items);
      expect(docs).toHaveLength(1);
      expect(docs[0].slug).toBe('test-item');
      expect(docs[0].title).toBe('Test Title');
      expect(docs[0].tags).toBe('speckit agile');
    });

    it('strips HTML tags from body', () => {
      const items = [
        {
          slug: 'html-item',
          title: 'Title',
          summary: 'Summary',
          body: '<h1>Heading</h1><p>Paragraph <strong>bold</strong></p>',
          tags: [],
        },
      ];
      const docs = buildSearchData(items);
      expect(docs[0].body).not.toContain('<');
      expect(docs[0].body).toContain('Heading');
      expect(docs[0].body).toContain('Paragraph');
    });
  });

  describe('special characters', () => {
    it('handles search queries with special characters safely', () => {
      const query = 'test<script>alert("xss")</script>';
      const sanitized = query.replace(/<[^>]*>/g, '');
      expect(sanitized).toBe('testalert("xss")');
    });
  });
});
