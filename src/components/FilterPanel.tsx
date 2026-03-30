'use client';

import type { FilterState } from '@/lib/filters';
import type { VocabularyEntry } from '@/types/vocabularies';
import { FilterChip } from '@/components/FilterChip';

interface FilterPanelProps {
  filters: FilterState;
  vocabularies: {
    roles: VocabularyEntry[];
    tools: VocabularyEntry[];
    contentTypes: VocabularyEntry[];
    journeyStages: VocabularyEntry[];
    tags: VocabularyEntry[];
  };
  onToggleFilter: (category: keyof FilterState, value: string) => void;
  onClearAll: () => void;
}

export function FilterPanel({
  filters,
  vocabularies,
  onToggleFilter,
  onClearAll,
}: FilterPanelProps) {
  const hasActive = Object.values(filters).some((arr) => arr.length > 0);

  return (
    <div className="space-y-6">
      {/* Active filters */}
      {hasActive && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">
              Active Filters
            </span>
            <button
              onClick={onClearAll}
              className="text-xs text-primary hover:underline"
            >
              Clear All
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {Object.entries(filters).map(([category, values]) =>
              values.map((value: string) => (
                <FilterChip
                  key={`${category}-${value}`}
                  label={value.replace(/-/g, ' ')}
                  onRemove={() =>
                    onToggleFilter(category as keyof FilterState, value)
                  }
                />
              ))
            )}
          </div>
        </div>
      )}

      {/* Filter groups */}
      <FilterGroup
        title="Role"
        items={vocabularies.roles}
        selected={filters.role}
        onToggle={(id) => onToggleFilter('role', id)}
      />
      <FilterGroup
        title="Tool"
        items={vocabularies.tools}
        selected={filters.tool}
        onToggle={(id) => onToggleFilter('tool', id)}
      />
      <FilterGroup
        title="Content Type"
        items={vocabularies.contentTypes}
        selected={filters.contentType}
        onToggle={(id) => onToggleFilter('contentType', id)}
      />
      <FilterGroup
        title="Journey Stage"
        items={vocabularies.journeyStages}
        selected={filters.journeyStage}
        onToggle={(id) => onToggleFilter('journeyStage', id)}
      />
      <FilterGroup
        title="Tag"
        items={vocabularies.tags}
        selected={filters.tag}
        onToggle={(id) => onToggleFilter('tag', id)}
      />
    </div>
  );
}

function FilterGroup({
  title,
  items,
  selected,
  onToggle,
}: {
  title: string;
  items: VocabularyEntry[];
  selected: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <div>
      <h3 className="text-sm font-medium text-foreground mb-2">{title}</h3>
      <div className="space-y-1">
        {items.map((item) => (
          <label
            key={item.id}
            className="flex items-center gap-2 text-sm cursor-pointer hover:bg-muted/80 rounded px-1 py-0.5"
          >
            <input
              type="checkbox"
              checked={selected.includes(item.id)}
              onChange={() => onToggle(item.id)}
              className="rounded border-input text-primary focus:ring-ring"
            />
            <span className="text-muted-foreground">{item.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
