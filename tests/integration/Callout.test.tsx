import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Callout } from '@/components/Callout';

describe('Callout', () => {
  it('renders note callout with correct styling', () => {
    const { container } = render(<Callout type="note">Test note</Callout>);
    const div = container.firstElementChild;
    expect(div?.className).toContain('bg-blue-50');
    expect(div?.className).toContain('border-blue-200');
    expect(screen.getByText('Note')).toBeTruthy();
    expect(screen.getByText('Test note')).toBeTruthy();
  });

  it('renders warning callout with amber styling', () => {
    const { container } = render(<Callout type="warning">Beware</Callout>);
    const div = container.firstElementChild;
    expect(div?.className).toContain('bg-amber-50');
    expect(screen.getByText('Warning')).toBeTruthy();
  });

  it('renders tip callout with green styling', () => {
    const { container } = render(<Callout type="tip">Helpful tip</Callout>);
    const div = container.firstElementChild;
    expect(div?.className).toContain('bg-green-50');
    expect(screen.getByText('Tip')).toBeTruthy();
  });

  it('renders icon SVG in callout', () => {
    const { container } = render(<Callout type="note">Content</Callout>);
    const svg = container.querySelector('svg');
    expect(svg).toBeTruthy();
  });

  it('renders empty callout without error', () => {
    const { container } = render(<Callout type="caution">{''}</Callout>);
    expect(container.firstElementChild).toBeTruthy();
    expect(screen.getByText('Caution')).toBeTruthy();
  });
});
