import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Figure } from '@/components/Figure';

describe('Figure', () => {
  it('renders image with src and alt', () => {
    render(<Figure src="/images/test.png" alt="Test image" />);
    const img = screen.getByAltText('Test image');
    expect(img).toBeTruthy();
    expect(img.getAttribute('src')).toBe('/images/test.png');
  });

  it('renders caption when provided', () => {
    render(<Figure src="/images/test.png" alt="Test" caption="A test caption" />);
    expect(screen.getByText('A test caption')).toBeTruthy();
  });

  it('does not render figcaption when no caption', () => {
    const { container } = render(<Figure src="/images/test.png" alt="Test" />);
    expect(container.querySelector('figcaption')).toBeNull();
  });
});
