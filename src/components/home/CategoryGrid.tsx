import Link from 'next/link';
import type { CatalogBundle } from '@/lib/catalog/load-config';
import type { ComputedCounts } from '@/lib/catalog/computed-counts';

interface Props {
  categories: CatalogBundle['categories'];
  counts: ComputedCounts;
  rrdsUrl: string;
  /** When false, hide the Design System tile. Defaults true. */
  showDesignSystemCard?: boolean;
}

export function CategoryGrid({
  categories,
  counts,
  rrdsUrl,
  showDesignSystemCard = true,
}: Props) {
  const sorted = [...categories]
    .filter((c) => !c.hideOnHome)
    .sort((a, b) => a.order - b.order);

  return (
    <section className="mb-section">
      <h2 className="text-2xl font-bold text-foreground mb-6">Browse by category</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {sorted.map((c) => {
          const n = counts.byCategory[c.slug] ?? 0;
          return (
            <Link
              key={c.slug}
              href={`/explore?category=${encodeURIComponent(c.slug)}`}
              className="block rounded-card border border-border p-3 text-center hover:border-primary transition-colors min-h-[44px]"
            >
              <span className="text-sm font-medium text-foreground block">{c.name}</span>
              <span className="text-xs text-muted-foreground">{n} items</span>
            </Link>
          );
        })}
        {showDesignSystemCard ? (
          <a
            href={rrdsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-card border-2 border-teal-600/50 p-3 text-center hover:border-teal-600 transition-colors min-h-[44px]"
          >
            <span className="text-sm font-medium text-foreground block">Design System</span>
            <span className="text-xs text-teal-700 dark:text-teal-400">External ↗</span>
          </a>
        ) : null}
      </div>
    </section>
  );
}
