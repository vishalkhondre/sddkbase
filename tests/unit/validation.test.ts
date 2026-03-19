import { describe, it, expect } from 'vitest';
import { validateFrontmatter, detectDuplicateSlugs } from '@/lib/validation';

describe('Frontmatter Validation', () => {
  const validFrontmatter = {
    title: 'Test Article',
    summary: 'A test article for validation.',
    tags: ['speckit'],
    roles: ['developer'],
    tools: ['speckit'],
    contentType: 'blog',
    status: 'published',
    lastUpdated: '2026-03-19',
    author: 'Test Author',
  };

  it('passes valid frontmatter', () => {
    const result = validateFrontmatter(validFrontmatter, 'test.md');
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('fails on missing required fields', () => {
    const { title, ...missing } = validFrontmatter;
    const result = validateFrontmatter(missing, 'test.md');
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it('fails on invalid contentType', () => {
    const result = validateFrontmatter(
      { ...validFrontmatter, contentType: 'invalid-type' },
      'test.md'
    );
    expect(result.valid).toBe(false);
  });

  it('fails on invalid date format', () => {
    const result = validateFrontmatter(
      { ...validFrontmatter, lastUpdated: 'not-a-date' },
      'test.md'
    );
    expect(result.valid).toBe(false);
  });

  it('warns on unknown vocabulary values', () => {
    const vocabularies = {
      tags: [{ id: 'speckit', label: 'SpecKit' }],
      roles: [{ id: 'developer', label: 'Developer' }],
      tools: [{ id: 'speckit', label: 'SpecKit' }],
    };
    const data = { ...validFrontmatter, tags: ['speckit', 'unknown-tag'] };
    const result = validateFrontmatter(data, 'test.md', vocabularies);
    expect(result.valid).toBe(true);
    expect(result.warnings.length).toBeGreaterThan(0);
    expect(result.warnings[0]).toContain('unknown-tag');
  });
});

describe('Duplicate Slug Detection', () => {
  it('detects duplicate slugs', () => {
    const slugMap = new Map<string, string[]>();
    slugMap.set('getting-started', ['content/blogs/getting-started.md', 'content/training/getting-started.md']);
    slugMap.set('unique', ['content/sops/unique.md']);
    const errors = detectDuplicateSlugs(slugMap);
    expect(errors).toHaveLength(1);
    expect(errors[0]).toContain('getting-started');
  });

  it('passes with unique slugs', () => {
    const slugMap = new Map<string, string[]>();
    slugMap.set('slug-a', ['file-a.md']);
    slugMap.set('slug-b', ['file-b.md']);
    const errors = detectDuplicateSlugs(slugMap);
    expect(errors).toHaveLength(0);
  });
});
