export type ExploreSort = 'newest' | 'alpha' | 'phase';
export type ExploreStatusFilter = 'published' | 'coming-soon' | 'all';

export interface ExploreState {
  category: string[];
  role: string[];
  phase: number | null;
  branch: number | null;
  domain: string | null;
  format: string[];
  status: ExploreStatusFilter;
  q: string;
  sort: ExploreSort;
}

const MULTI_KEYS = ['category', 'role', 'format'] as const;

function parseMulti(key: string, sp: URLSearchParams): string[] {
  const all = sp.getAll(key);
  const out: string[] = [];
  for (const v of all) {
    for (const part of v.split(',').map((s) => s.trim()).filter(Boolean)) {
      out.push(part);
    }
  }
  return [...new Set(out)];
}

function parseIntOrNull(s: string | null): number | null {
  if (s === null || s === '') return null;
  const n = Number.parseInt(s, 10);
  return Number.isFinite(n) ? n : null;
}

export function parseExploreSearchParams(sp: URLSearchParams): ExploreState {
  const sortRaw = sp.get('sort');
  const sort: ExploreSort =
    sortRaw === 'alpha' || sortRaw === 'phase' ? sortRaw : 'newest';

  const statusRaw = sp.get('status');
  const status: ExploreStatusFilter =
    statusRaw === 'coming-soon'
      ? 'coming-soon'
      : statusRaw === 'all'
        ? 'all'
        : statusRaw === 'published'
          ? 'published'
          : 'published';

  return {
    category: parseMulti('category', sp),
    role: parseMulti('role', sp),
    phase: parseIntOrNull(sp.get('phase')),
    branch: parseIntOrNull(sp.get('branch')),
    domain: sp.get('domain')?.trim() || null,
    format: parseMulti('format', sp),
    status,
    q: sp.get('q')?.trim() ?? '',
    sort,
  };
}

export function exploreStateToSearchParams(state: ExploreState): URLSearchParams {
  const p = new URLSearchParams();
  for (const k of MULTI_KEYS) {
    const arr = state[k];
    for (const v of arr) {
      p.append(k, v);
    }
  }
  if (state.phase !== null) p.set('phase', String(state.phase));
  if (state.branch !== null) p.set('branch', String(state.branch));
  if (state.domain) p.set('domain', state.domain);
  if (state.status !== 'published') p.set('status', state.status);
  if (state.q) p.set('q', state.q);
  if (state.sort !== 'newest') p.set('sort', state.sort);
  return p;
}
