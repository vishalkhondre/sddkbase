import type { ContentItemRecord } from '@/lib/schemas/content-item';
import type { CatalogBundle } from '@/lib/catalog/load-config';

export interface ComputedCounts {
  byCategory: Record<string, number>;
  byRole: Record<string, number>;
  byPhase: Record<number, { total: number; published: number }>;
  byDomain: Record<string, number>;
  byBranch: Record<number, number>;
  overall: { total: number; published: number };
}

function domainForBranch(branch: number, bundle: CatalogBundle): string | null {
  for (const d of bundle.domains) {
    if (d.branches.includes(branch)) return d.slug;
  }
  return null;
}

/**
 * Role counts: items with `all-roles` increment every visible role except `all-roles`.
 * Category, role, domain, and branch tallies on the home page count **published** items only so
 * they align with the hero published total and Explore’s default `status=published` filter.
 * Phase stats still track total vs published for roadmap.
 */
export function computeCounts(items: ContentItemRecord[], bundle: CatalogBundle): ComputedCounts {
  const visibleRoles = bundle.roles.filter((r) => !r.hidden).map((r) => r.slug);
  const byCategory: Record<string, number> = {};
  const byRole: Record<string, number> = {};
  const byPhase: Record<number, { total: number; published: number }> = {};
  const byDomain: Record<string, number> = {};
  const byBranch: Record<number, number> = {};
  let published = 0;

  for (const r of visibleRoles) {
    byRole[r] = 0;
  }

  for (const c of bundle.categories) {
    byCategory[c.slug] = 0;
  }

  for (const item of items) {
    const isPub = item.status === 'published';

    if (isPub) {
      byCategory[item.category] = (byCategory[item.category] ?? 0) + 1;

      const incRole = (role: string) => {
        if (byRole[role] !== undefined) byRole[role] += 1;
      };

      if (item.roles.includes('all-roles')) {
        for (const r of visibleRoles) {
          if (r !== 'all-roles') incRole(r);
        }
      } else {
        for (const r of item.roles) {
          if (byRole[r] !== undefined) incRole(r);
        }
      }

      byBranch[item.branch] = (byBranch[item.branch] ?? 0) + 1;

      const dom = domainForBranch(item.branch, bundle);
      if (dom) {
        byDomain[dom] = (byDomain[dom] ?? 0) + 1;
      }
    }

    const ph = item.phase;
    if (!byPhase[ph]) byPhase[ph] = { total: 0, published: 0 };
    byPhase[ph].total += 1;
    if (isPub) {
      byPhase[ph].published += 1;
      published += 1;
    }
  }

  return {
    byCategory,
    byRole,
    byPhase,
    byDomain,
    byBranch,
    overall: { total: items.length, published },
  };
}
