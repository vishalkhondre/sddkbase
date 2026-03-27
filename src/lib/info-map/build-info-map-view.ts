import type { ContentItemRecord } from '@/lib/schemas/content-item';
import type { CatalogBundle } from '@/lib/catalog/load-config';
import type { InfoMapConfig, InfoMapItem } from '@/lib/schemas/info-map';

export type InfoMapLeafStatus = 'published' | 'todo';

export interface InfoMapLeafView {
  slug: string;
  title: string;
  category: string;
  categoryLabel: string;
  status: InfoMapLeafStatus;
}

export interface InfoMapGroupView {
  name: string;
  items: InfoMapLeafView[];
}

export interface InfoMapBranchView {
  number: number;
  name: string;
  published: number;
  total: number;
  groups: InfoMapGroupView[];
  looseItems: InfoMapLeafView[];
}

export interface InfoMapDomainView {
  slug: string;
  name: string;
  color: string;
  phase: number;
  published: number;
  total: number;
  branches: InfoMapBranchView[];
}

export interface InfoMapStats {
  published: number;
  remaining: number;
  total: number;
}

export interface InfoMapPageModel {
  domains: InfoMapDomainView[];
  stats: InfoMapStats;
  defaultExpandedDomainSlug: string | null;
}

function categoryLabel(bundle: CatalogBundle, slug: string): string {
  return bundle.categories.find((c) => c.slug === slug)?.name ?? slug;
}

function resolveLeaf(
  item: InfoMapItem,
  bySlug: Map<string, ContentItemRecord>,
  bundle: CatalogBundle
): InfoMapLeafView {
  const rec = bySlug.get(item.slug);
  const status: InfoMapLeafStatus =
    rec?.status === 'published' ? 'published' : 'todo';
  return {
    slug: item.slug,
    title: item.title,
    category: item.category,
    categoryLabel: categoryLabel(bundle, item.category),
    status,
  };
}

function countPublished(items: InfoMapLeafView[]): number {
  return items.filter((i) => i.status === 'published').length;
}

function branchItems(branch: InfoMapConfig['domains'][number]['branches'][number]): InfoMapItem[] {
  const fromGroups = (branch.groups ?? []).flatMap((g) => g.items);
  const loose = branch.items ?? [];
  return [...fromGroups, ...loose];
}

export function buildInfoMapPageModel(
  config: InfoMapConfig,
  bundle: CatalogBundle,
  catalogItems: ContentItemRecord[]
): InfoMapPageModel {
  const bySlug = new Map(catalogItems.map((c) => [c.slug, c]));

  let totalLeaves = 0;
  let publishedLeaves = 0;

  const domains: InfoMapDomainView[] = config.domains.map((d) => {
    let dPub = 0;
    let dTot = 0;
    const branches: InfoMapBranchView[] = d.branches.map((b) => {
      const groups: InfoMapGroupView[] = (b.groups ?? []).map((g) => ({
        name: g.name,
        items: g.items.map((it) => resolveLeaf(it, bySlug, bundle)),
      }));
      const looseItems = (b.items ?? []).map((it) => resolveLeaf(it, bySlug, bundle));
      const allLeaves = [...groups.flatMap((g) => g.items), ...looseItems];
      const pub = countPublished(allLeaves);
      const tot = allLeaves.length;
      dPub += pub;
      dTot += tot;
      totalLeaves += tot;
      publishedLeaves += pub;
      return {
        number: b.number,
        name: b.name,
        published: pub,
        total: tot,
        groups,
        looseItems,
      };
    });
    return {
      slug: d.slug,
      name: d.name,
      color: d.color,
      phase: d.phase,
      published: dPub,
      total: dTot,
      branches,
    };
  });

  let bestTime = -1;
  let defaultExpandedDomainSlug: string | null = null;

  for (const d of config.domains) {
    for (const b of d.branches) {
      for (const it of branchItems(b)) {
        const rec = bySlug.get(it.slug);
        if (rec?.status !== 'published' || !rec.date_published) continue;
        const t = Date.parse(rec.date_published);
        if (Number.isNaN(t)) continue;
        if (t >= bestTime) {
          bestTime = t;
          defaultExpandedDomainSlug = d.slug;
        }
      }
    }
  }

  return {
    domains,
    stats: {
      published: publishedLeaves,
      remaining: totalLeaves - publishedLeaves,
      total: totalLeaves,
    },
    defaultExpandedDomainSlug,
  };
}
