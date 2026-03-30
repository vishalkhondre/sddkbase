import { describe, it, expect } from 'vitest';
import {
  parseExploreSearchParams,
  exploreStateToSearchParams,
  type ExploreState,
} from '@/lib/explore-url';

const empty: ExploreState = {
  category: [],
  role: [],
  phase: null,
  branch: null,
  domain: null,
  format: [],
  status: 'published',
  q: '',
  sort: 'newest',
};

describe('explore URL round-trip', () => {
  it('round-trips default state', () => {
    const sp = exploreStateToSearchParams(empty);
    expect(parseExploreSearchParams(sp)).toEqual(empty);
  });

  it('round-trips facets, phase, branch, domain, q, sort, status', () => {
    const state: ExploreState = {
      ...empty,
      category: ['sop', 'diagram'],
      role: ['developer', 'qa'],
      phase: 3,
      branch: 7,
      domain: 'dom-a',
      format: ['html', 'docx'],
      status: 'published',
      q: 'api standards',
      sort: 'alpha',
    };
    const again = parseExploreSearchParams(exploreStateToSearchParams(state));
    expect(again).toEqual(state);
  });

  it('parses repeated multi-value params', () => {
    const sp = new URLSearchParams();
    sp.append('category', 'a');
    sp.append('category', 'b');
    sp.set('role', 'developer,qa');
    const parsed = parseExploreSearchParams(sp);
    expect(parsed.category).toEqual(['a', 'b']);
    expect(parsed.role).toEqual(['developer', 'qa']);
  });
});
