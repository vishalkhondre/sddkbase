import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';

describe('MarkdownRenderer Component', () => {
  it('applies prose classes to the wrapper div', () => {
    const { container } = render(<MarkdownRenderer html="<p>Hello</p>" />);
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.classList.contains('prose')).toBe(true);
    expect(wrapper.classList.contains('prose-slate')).toBe(true);
  });

  it('renders HTML content via dangerouslySetInnerHTML', () => {
    const html = '<h2>Test Heading</h2><p>Test paragraph content</p>';
    const { container } = render(<MarkdownRenderer html={html} />);
    const heading = container.querySelector('h2');
    expect(heading).not.toBeNull();
    expect(heading?.textContent).toBe('Test Heading');
    const paragraph = container.querySelector('p');
    expect(paragraph).not.toBeNull();
    expect(paragraph?.textContent).toBe('Test paragraph content');
  });

  it('has expected Tailwind typography classes', () => {
    const { container } = render(<MarkdownRenderer html="<p>Content</p>" />);
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.className).toContain('prose');
    expect(wrapper.className).toContain('max-w-none');
    expect(wrapper.className).toContain('lg:prose-lg');
  });
});
