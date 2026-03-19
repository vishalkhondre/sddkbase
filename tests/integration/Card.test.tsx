import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Card } from '@/components/Card';

describe('Card Component', () => {
  const defaultProps = {
    slug: 'test-item',
    title: 'Test Title',
    summary: 'Test summary text for the card',
    tags: ['speckit', 'agile'],
    contentType: 'blog',
    roles: ['developer'],
    lastUpdated: '2026-03-19',
  };

  it('renders title and summary', () => {
    render(<Card {...defaultProps} />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test summary text for the card')).toBeInTheDocument();
  });

  it('renders content type badge', () => {
    render(<Card {...defaultProps} />);
    expect(screen.getByText('blog')).toBeInTheDocument();
  });

  it('renders tags', () => {
    render(<Card {...defaultProps} />);
    expect(screen.getByText('speckit')).toBeInTheDocument();
    expect(screen.getByText('agile')).toBeInTheDocument();
  });

  it('renders role badges', () => {
    render(<Card {...defaultProps} />);
    expect(screen.getByText('developer')).toBeInTheDocument();
  });

  it('renders last updated date', () => {
    render(<Card {...defaultProps} />);
    const dateElement = screen.getByText(/3\/19\/2026|19\/03\/2026|2026/);
    expect(dateElement).toBeInTheDocument();
  });

  it('links to content detail page', () => {
    render(<Card {...defaultProps} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/content/test-item');
  });

  it('renders thumbnail when provided', () => {
    render(<Card {...defaultProps} thumbnail="/images/test.png" />);
    const img = screen.getByAltText('Test Title');
    expect(img).toHaveAttribute('src', '/images/test.png');
  });
});
