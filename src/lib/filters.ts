import type { ContentItemMeta } from '@/types/content';

export interface FilterState {
  role: string[];
  tool: string[];
  contentType: string[];
  journeyStage: string[];
  tag: string[];
}

export const emptyFilters: FilterState = {
  role: [],
  tool: [],
  contentType: [],
  journeyStage: [],
  tag: [],
};

export function applyFilters(
  items: ContentItemMeta[],
  filters: FilterState
): ContentItemMeta[] {
  return items.filter((item) => {
    // AND across facet categories
    // OR within the same category

    if (filters.role.length > 0) {
      const matchesRole = filters.role.some((r) => item.roles.includes(r));
      if (!matchesRole) return false;
    }

    if (filters.tool.length > 0) {
      const matchesTool = filters.tool.some((t) => item.tools.includes(t));
      if (!matchesTool) return false;
    }

    if (filters.contentType.length > 0) {
      if (!filters.contentType.includes(item.contentType)) return false;
    }

    if (filters.journeyStage.length > 0) {
      if (!item.journeyStage || !filters.journeyStage.includes(item.journeyStage))
        return false;
    }

    if (filters.tag.length > 0) {
      const matchesTag = filters.tag.some((t) => item.tags.includes(t));
      if (!matchesTag) return false;
    }

    return true;
  });
}

export function hasActiveFilters(filters: FilterState): boolean {
  return Object.values(filters).some((arr) => arr.length > 0);
}
