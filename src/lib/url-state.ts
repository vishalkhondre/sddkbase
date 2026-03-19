import type { FilterState } from '@/lib/filters';

export interface UrlState {
  q: string;
  filters: FilterState;
  page: number;
}

export function parseUrlState(searchParams: URLSearchParams): UrlState {
  const q = searchParams.get('q') || '';
  const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);

  const filters: FilterState = {
    role: parseArrayParam(searchParams.get('role')),
    tool: parseArrayParam(searchParams.get('tool')),
    contentType: parseArrayParam(searchParams.get('type')),
    journeyStage: parseArrayParam(searchParams.get('stage')),
    tag: parseArrayParam(searchParams.get('tag')),
  };

  return { q, filters, page };
}

export function buildUrlParams(state: UrlState): string {
  const params = new URLSearchParams();

  if (state.q) params.set('q', state.q);
  if (state.filters.role.length > 0)
    params.set('role', state.filters.role.join(','));
  if (state.filters.tool.length > 0)
    params.set('tool', state.filters.tool.join(','));
  if (state.filters.contentType.length > 0)
    params.set('type', state.filters.contentType.join(','));
  if (state.filters.journeyStage.length > 0)
    params.set('stage', state.filters.journeyStage.join(','));
  if (state.filters.tag.length > 0)
    params.set('tag', state.filters.tag.join(','));
  if (state.page > 1) params.set('page', state.page.toString());

  const str = params.toString();
  return str ? `?${str}` : '';
}

function parseArrayParam(value: string | null): string[] {
  if (!value) return [];
  return value.split(',').filter(Boolean);
}

export function toggleFilter(
  filters: FilterState,
  category: keyof FilterState,
  value: string
): FilterState {
  const current = filters[category];
  const updated = current.includes(value)
    ? current.filter((v) => v !== value)
    : [...current, value];
  return { ...filters, [category]: updated };
}
