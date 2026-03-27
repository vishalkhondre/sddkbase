import type { CatalogBundle } from '@/lib/catalog/load-config';

export interface LearningPathNavContext {
  pathName: string;
  pathLabel: string;
  currentIndex: number;
  totalItems: number;
  prevSlug?: string;
  nextSlug?: string;
}

/** First path that contains `slug`; uses first index if slug repeats. */
export function findLearningPathNavContext(
  bundle: CatalogBundle,
  slug: string
): LearningPathNavContext | null {
  for (const lp of bundle.learningPaths) {
    const slugs = lp.stages.flatMap((s) => s.items.map((i) => i.slug));
    const idx = slugs.indexOf(slug);
    if (idx === -1) continue;
    return {
      pathName: lp.role,
      pathLabel: lp.title,
      currentIndex: idx,
      totalItems: slugs.length,
      prevSlug: idx > 0 ? slugs[idx - 1] : undefined,
      nextSlug: idx < slugs.length - 1 ? slugs[idx + 1] : undefined,
    };
  }
  return null;
}
