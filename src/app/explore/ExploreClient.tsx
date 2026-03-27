'use client';

import { useCallback, useMemo, useEffect, useState } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import type { ContentItemRecord } from '@/lib/schemas/content-item';
import type { CatalogBundle } from '@/lib/catalog/load-config';
import {
  parseExploreSearchParams,
  exploreStateToSearchParams,
  type ExploreState,
} from '@/lib/explore-url';
import { filterExploreItems, sortExploreItems } from '@/lib/explore-filters';
import { ExploreFilterPanel } from '@/components/explore/ExploreFilterPanel';
import { ExploreContentGrid } from '@/components/explore/ExploreContentGrid';

interface Props {
  initialItems: ContentItemRecord[];
  bundle: CatalogBundle;
}

function textMatches(item: ContentItemRecord, q: string): boolean {
  const s = q.trim().toLowerCase();
  if (!s) return true;
  if (item.title.toLowerCase().includes(s)) return true;
  if (item.description.toLowerCase().includes(s)) return true;
  return (item.tags ?? []).some((t) => t.toLowerCase().includes(s));
}

export function ExploreClient({ initialItems, bundle }: Props) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

  const [state, setState] = useState<ExploreState>(() =>
    parseExploreSearchParams(new URLSearchParams(searchParams.toString()))
  );

  useEffect(() => {
    setState(parseExploreSearchParams(new URLSearchParams(searchParams.toString())));
  }, [searchParams]);

  const syncUrl = useCallback(
    (next: ExploreState) => {
      const p = exploreStateToSearchParams(next);
      const qs = p.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [router, pathname]
  );

  const onChange = useCallback(
    (next: ExploreState) => {
      setState(next);
      syncUrl(next);
    },
    [syncUrl]
  );

  const visible = useMemo(() => {
    const facetFiltered = filterExploreItems(initialItems, state, bundle);
    const qFiltered = facetFiltered.filter((i) => textMatches(i, state.q));
    return sortExploreItems(qFiltered, state.sort);
  }, [initialItems, state, bundle]);

  const domains = bundle.domains.map((d) => ({ slug: d.slug, name: d.name }));
  const categories = bundle.categories.map((c) => ({ slug: c.slug, name: c.name }));
  const roles = bundle.roles.filter((r) => !r.hidden).map((r) => ({ slug: r.slug, name: r.name }));

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <ExploreFilterPanel
        state={state}
        onChange={onChange}
        domains={domains}
        categories={categories}
        roles={roles}
      />
      <div className="flex-1 min-w-0">
        <ExploreContentGrid items={visible} basePath={basePath} />
      </div>
    </div>
  );
}
