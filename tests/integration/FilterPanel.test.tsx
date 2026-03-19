import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FilterPanel } from '@/components/FilterPanel';
import { emptyFilters } from '@/lib/filters';

const mockVocabs = {
  roles: [{ id: 'developer', label: 'Developer' }],
  tools: [{ id: 'speckit', label: 'GitHub SpecKit' }],
  contentTypes: [{ id: 'blog', label: 'Blog' }],
  journeyStages: [{ id: 'getting-started', label: 'Getting Started' }],
  tags: [{ id: 'agile', label: 'Agile' }],
};

describe('FilterPanel Component', () => {
  it('renders filter groups', () => {
    render(
      <FilterPanel
        filters={emptyFilters}
        vocabularies={mockVocabs}
        onToggleFilter={() => {}}
        onClearAll={() => {}}
      />
    );
    expect(screen.getByText('Role')).toBeInTheDocument();
    expect(screen.getByText('Tool')).toBeInTheDocument();
    expect(screen.getByText('Developer')).toBeInTheDocument();
  });

  it('calls onToggleFilter when checkbox clicked', () => {
    const onToggle = vi.fn();
    render(
      <FilterPanel
        filters={emptyFilters}
        vocabularies={mockVocabs}
        onToggleFilter={onToggle}
        onClearAll={() => {}}
      />
    );
    fireEvent.click(screen.getByText('Developer'));
    expect(onToggle).toHaveBeenCalledWith('role', 'developer');
  });

  it('shows Clear All when filters active', () => {
    render(
      <FilterPanel
        filters={{ ...emptyFilters, role: ['developer'] }}
        vocabularies={mockVocabs}
        onToggleFilter={() => {}}
        onClearAll={() => {}}
      />
    );
    expect(screen.getByText('Clear All')).toBeInTheDocument();
  });
});
