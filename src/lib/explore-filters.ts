import type { ContentItemRecord } from '@/lib/schemas/content-item';
import type { CatalogBundle } from '@/lib/catalog/load-config';
import type { ExploreState } from '@/lib/explore-url';

function branchInDomain(branch: number, domainSlug: string, bundle: CatalogBundle): boolean {
  const d = bundle.domains.find((x) => x.slug === domainSlug);
  return d ? d.branches.includes(branch) : false;
}

export function filterExploreItems(
  items: ContentItemRecord[],
  state: ExploreState,
  bundle: CatalogBundle
): ContentItemRecord[] {
  return items.filter((item) => {
    if (state.category.length && !state.category.includes(item.category)) return false;
    if (state.role.length) {
      const match =
        item.roles.some((r) => state.role.includes(r)) ||
        (item.roles.includes('all-roles') && state.role.some((r) => r !== 'all-roles'));
      if (!match) return false;
    }
    if (state.phase !== null && item.phase !== state.phase) return false;
    if (state.branch !== null && item.branch !== state.branch) return false;
    if (state.domain && !branchInDomain(item.branch, state.domain, bundle)) return false;
    if (state.format.length && !state.format.includes(item.format)) return false;
    if (state.status === 'published' && item.status !== 'published') return false;
    if (state.status === 'coming-soon' && item.status !== 'coming-soon') return false;
    return true;
  });
}

export function sortExploreItems(
  items: ContentItemRecord[],
  sort: ExploreState['sort']
): ContentItemRecord[] {
  const copy = [...items];
  if (sort === 'alpha') {
    copy.sort((a, b) => a.title.localeCompare(b.title));
    return copy;
  }
  if (sort === 'phase') {
    copy.sort((a, b) => {
      if (a.phase !== b.phase) return a.phase - b.phase;
      if (a.branch !== b.branch) return a.branch - b.branch;
      return a.title.localeCompare(b.title);
    });
    return copy;
  }
  copy.sort((a, b) => {
    const da = a.date_published ?? '';
    const db = b.date_published ?? '';
    if (da !== db) return db.localeCompare(da);
    return a.title.localeCompare(b.title);
  });
  return copy;
}
