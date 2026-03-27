'use client';

import { useCallback, useMemo, useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { ContentItemMeta } from '@/types/content';
import type { Vocabularies } from '@/types/vocabularies';
import type { SearchDocument } from '@/lib/search';
import { applyFilters, type FilterState } from '@/lib/filters';
import { emptyFilters } from '@/lib/filters';
import { toggleFilter } from '@/lib/url-state';
import { CardGrid } from '@/components/CardGrid';
import { SearchBar } from '@/components/SearchBar';
import { FilterPanel } from '@/components/FilterPanel';
import { Pagination } from '@/components/Pagination';
import { EmptyState } from '@/components/EmptyState';
import { Breadcrumb } from '@/components/Breadcrumb';

const PAGE_SIZE = 20;

interface BrowseClientProps {
  allItems: ContentItemMeta[];
  vocabularies: Vocabularies;
  searchDocuments: SearchDocument[];
}

export function BrowseClient({
  allItems,
  vocabularies,
  searchDocuments,
}: BrowseClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState<FilterState>(() => ({
    role: parseParam(searchParams.get('role')),
    tool: parseParam(searchParams.get('tool')),
    contentType: parseParam(searchParams.get('type')),
    journeyStage: parseParam(searchParams.get('stage')),
    tag: parseParam(searchParams.get('tag')),
  }));
  const [page, setPage] = useState(
    Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
  );

  // Search filtering
  const searchMatches = useMemo(() => {
    if (!query.trim()) return new Set(allItems.map((i) => i.slug));
    const q = query.toLowerCase();
    return new Set(
      searchDocuments
        .filter(
          (doc) =>
            doc.title.toLowerCase().includes(q) ||
            doc.summary.toLowerCase().includes(q) ||
            doc.body.toLowerCase().includes(q) ||
            doc.tags.toLowerCase().includes(q)
        )
        .map((doc) => doc.slug)
    );
  }, [query, allItems, searchDocuments]);

  // Apply filters
  const filteredItems = useMemo(() => {
    const searched = allItems.filter((item) => searchMatches.has(item.slug));
    return applyFilters(searched, filters);
  }, [allItems, searchMatches, filters]);

  const totalPages = Math.ceil(filteredItems.length / PAGE_SIZE);
  const pagedItems = filteredItems.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  // Update URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (filters.role.length) params.set('role', filters.role.join(','));
    if (filters.tool.length) params.set('tool', filters.tool.join(','));
    if (filters.contentType.length)
      params.set('type', filters.contentType.join(','));
    if (filters.journeyStage.length)
      params.set('stage', filters.journeyStage.join(','));
    if (filters.tag.length) params.set('tag', filters.tag.join(','));
    if (page > 1) params.set('page', page.toString());
    const str = params.toString();
    router.replace(`/browse${str ? `?${str}` : ''}`, { scroll: false });
  }, [query, filters, page, router]);

  const handleSearch = useCallback((q: string) => {
    setQuery(q);
    setPage(1);
  }, []);

  const handleToggleFilter = useCallback(
    (category: keyof FilterState, value: string) => {
      setFilters((prev) => toggleFilter(prev, category, value));
      setPage(1);
    },
    []
  );

  const handleClearAll = useCallback(() => {
    setFilters(emptyFilters);
    setQuery('');
    setPage(1);
  }, []);

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Browse All' }]} />
      <h1 className="text-3xl font-bold text-foreground mb-6">Browse All Content</h1>

      <div className="mb-6">
        <SearchBar initialQuery={query} onSearch={handleSearch} />
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <FilterPanel
            filters={filters}
            vocabularies={vocabularies}
            onToggleFilter={handleToggleFilter}
            onClearAll={handleClearAll}
          />
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          <p className="text-sm text-muted-foreground mb-4">
            {filteredItems.length}{' '}
            {filteredItems.length === 1 ? 'result' : 'results'}
          </p>

          {pagedItems.length > 0 ? (
            <>
              <CardGrid items={pagedItems} />
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                buildUrl={(p) => {
                  const params = new URLSearchParams();
                  if (query) params.set('q', query);
                  if (filters.role.length)
                    params.set('role', filters.role.join(','));
                  if (filters.tool.length)
                    params.set('tool', filters.tool.join(','));
                  if (filters.contentType.length)
                    params.set('type', filters.contentType.join(','));
                  if (filters.journeyStage.length)
                    params.set('stage', filters.journeyStage.join(','));
                  if (filters.tag.length)
                    params.set('tag', filters.tag.join(','));
                  if (p > 1) params.set('page', p.toString());
                  const str = params.toString();
                  return `/browse${str ? `?${str}` : ''}`;
                }}
              />
            </>
          ) : (
            <EmptyState
              title="No results found"
              message="Try broadening your search or clearing filters."
              actionLabel="Clear all filters"
              actionHref="/browse"
            />
          )}
        </div>
      </div>
    </div>
  );
}

function parseParam(value: string | null): string[] {
  if (!value) return [];
  return value.split(',').filter(Boolean);
}
