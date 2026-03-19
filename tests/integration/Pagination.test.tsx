import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Pagination } from '@/components/Pagination';

describe('Pagination Component', () => {
  it('renders nothing when totalPages is 1', () => {
    const { container } = render(
      <Pagination currentPage={1} totalPages={1} buildUrl={(p) => `?page=${p}`} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders page numbers', () => {
    render(
      <Pagination currentPage={1} totalPages={3} buildUrl={(p) => `?page=${p}`} />
    );
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('shows Next link on first page', () => {
    render(
      <Pagination currentPage={1} totalPages={3} buildUrl={(p) => `?page=${p}`} />
    );
    expect(screen.getByText('Next')).toBeInTheDocument();
    expect(screen.queryByText('Previous')).not.toBeInTheDocument();
  });

  it('shows Previous link on last page', () => {
    render(
      <Pagination currentPage={3} totalPages={3} buildUrl={(p) => `?page=${p}`} />
    );
    expect(screen.getByText('Previous')).toBeInTheDocument();
    expect(screen.queryByText('Next')).not.toBeInTheDocument();
  });
});
