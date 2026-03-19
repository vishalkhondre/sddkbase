import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SearchBar } from '@/components/SearchBar';

describe('SearchBar Component', () => {
  it('renders input with placeholder', () => {
    render(<SearchBar onSearch={() => {}} />);
    expect(screen.getByPlaceholderText('Search content...')).toBeInTheDocument();
  });

  it('calls onSearch when input changes', () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'test' } });
    expect(onSearch).toHaveBeenCalledWith('test');
  });

  it('shows clear button when query present', () => {
    render(<SearchBar initialQuery="test" onSearch={() => {}} />);
    expect(screen.getByLabelText('Clear search')).toBeInTheDocument();
  });

  it('clears input on clear button click', () => {
    const onSearch = vi.fn();
    render(<SearchBar initialQuery="test" onSearch={onSearch} />);
    fireEvent.click(screen.getByLabelText('Clear search'));
    expect(onSearch).toHaveBeenCalledWith('');
  });
});
