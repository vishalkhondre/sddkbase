import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CodeBlock } from '@/components/CodeBlock';

describe('CodeBlock Component', () => {
  it('renders with a copy button', () => {
    render(<CodeBlock code="console.log('hello');" language="typescript" />);
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
  });

  it('copy button has aria-label "Copy code"', () => {
    render(<CodeBlock code="const x = 1;" />);
    const button = screen.getByLabelText('Copy code');
    expect(button).toBeInTheDocument();
  });

  it('renders language label when provided', () => {
    render(<CodeBlock code="const x = 1;" language="typescript" />);
    expect(screen.getByText('typescript')).toBeInTheDocument();
  });

  it('does not render language label when not provided', () => {
    const { container } = render(<CodeBlock code="const x = 1;" />);
    const langSpan = container.querySelector('.font-mono');
    expect(langSpan).not.toBeInTheDocument();
  });
});
