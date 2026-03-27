import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ContentTypeBadge } from '@/components/ContentTypeBadge';

describe('ContentTypeBadge', () => {
  it('renders label for known content type', () => {
    render(<ContentTypeBadge contentType="blog" />);
    expect(screen.getByText('Blog')).toBeTruthy();
  });

  it('renders with accent color classes', () => {
    const { container } = render(<ContentTypeBadge contentType="sop" />);
    const badge = container.querySelector('span');
    expect(badge?.className).toContain('bg-green-50');
    expect(badge?.className).toContain('text-green-700');
  });

  it('renders icon SVG element', () => {
    const { container } = render(<ContentTypeBadge contentType="blog" />);
    const svg = container.querySelector('svg');
    expect(svg).toBeTruthy();
  });

  it('renders fallback for unknown content type', () => {
    render(<ContentTypeBadge contentType="unknown-type" />);
    expect(screen.getByText('Content')).toBeTruthy();
  });

  it('renders all 11 content types without error', () => {
    const types = [
      'training-material', 'knowledge-base', 'sop', 'cheat-sheet',
      'constitution', 'template', 'tool-guide', 'playbook', 'blog',
      'slides', 'diagram-asset',
    ];
    for (const type of types) {
      const { unmount } = render(<ContentTypeBadge contentType={type} />);
      unmount();
    }
  });
});
