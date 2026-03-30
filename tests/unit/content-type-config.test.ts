import { describe, it, expect } from 'vitest';
import { CONTENT_TYPE_CONFIGS, getContentTypeConfig } from '@/lib/content-type-config';

describe('content-type-config', () => {
  it('defines all 11 content types', () => {
    expect(CONTENT_TYPE_CONFIGS).toHaveLength(11);
  });

  it('each config has required fields', () => {
    for (const config of CONTENT_TYPE_CONFIGS) {
      expect(config.id).toBeTruthy();
      expect(config.label).toBeTruthy();
      expect(config.iconName).toBeTruthy();
      expect(config.accentColor).toBeTruthy();
      expect(config.bgColor).toMatch(/^bg-/);
      expect(config.textColor).toMatch(/^text-/);
      expect(config.borderColor).toMatch(/^border-/);
    }
  });

  it('getContentTypeConfig returns config for known type', () => {
    const config = getContentTypeConfig('blog');
    expect(config.id).toBe('blog');
    expect(config.label).toBe('Blog');
    expect(config.iconName).toBe('PenIcon');
  });

  it('getContentTypeConfig returns fallback for unknown type', () => {
    const config = getContentTypeConfig('unknown-type');
    expect(config.id).toBe('unknown');
    expect(config.label).toBe('Content');
  });

  it('all content type IDs are unique', () => {
    const ids = CONTENT_TYPE_CONFIGS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
