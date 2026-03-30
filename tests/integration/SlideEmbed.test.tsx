import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SlideEmbed } from '@/components/SlideEmbed';

describe('SlideEmbed', () => {
  it('renders iframe with correct src', () => {
    render(<SlideEmbed slideUrl="/assets/slides/test.html" title="Test Slides" />);
    const iframe = document.querySelector('iframe');
    expect(iframe).toBeTruthy();
    expect(iframe?.getAttribute('src')).toBe('/assets/slides/test.html');
  });

  it('renders Open Presentation button with correct href', () => {
    render(<SlideEmbed slideUrl="/assets/slides/test.html" title="Test Slides" />);
    const link = screen.getByText('Open Presentation');
    expect(link.closest('a')?.getAttribute('href')).toBe('/assets/slides/test.html');
    expect(link.closest('a')?.getAttribute('target')).toBe('_blank');
    expect(link.closest('a')?.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('renders unavailable message when slideUrl is empty', () => {
    render(<SlideEmbed slideUrl="" title="Test" />);
    expect(screen.getByText('Presentation Unavailable')).toBeTruthy();
  });

  it('sets lazy loading on iframe', () => {
    render(<SlideEmbed slideUrl="/assets/slides/test.html" title="Test" />);
    const iframe = document.querySelector('iframe');
    expect(iframe?.getAttribute('loading')).toBe('lazy');
  });
});
