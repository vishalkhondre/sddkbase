import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CategoryCard } from '@/components/CategoryCard';

describe('CategoryCard Component', () => {
  it('renders category label and count', () => {
    render(
      <CategoryCard contentType="blog" label="Blog" count={5} />
    );
    expect(screen.getByText('Blog')).toBeInTheDocument();
    expect(screen.getByText('5 items')).toBeInTheDocument();
  });

  it('uses singular form for count of 1', () => {
    render(
      <CategoryCard contentType="sop" label="SOP" count={1} />
    );
    expect(screen.getByText('1 item')).toBeInTheDocument();
  });

  it('links to category page', () => {
    render(
      <CategoryCard contentType="blog" label="Blog" count={3} />
    );
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/category/blog');
  });
});
