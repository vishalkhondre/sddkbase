import Link from 'next/link';
import type { CatalogBundle } from '@/lib/catalog/load-config';
import type { ComputedCounts } from '@/lib/catalog/computed-counts';

interface Props {
  domains: CatalogBundle['domains'];
  counts: ComputedCounts;
}

export function DomainExplorer({ domains, counts }: Props) {
  return (
    <section className="mb-section">
      <h2 className="text-2xl font-bold text-foreground mb-6">Explore by domain</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {domains.map((d) => {
          const n = counts.byDomain[d.slug] ?? 0;
          return (
            <Link
              key={d.slug}
              href={`/explore?domain=${encodeURIComponent(d.slug)}`}
              className="block rounded-card border border-border p-4 hover:border-primary transition-colors"
              style={{ borderTopWidth: 3, borderTopColor: d.color }}
            >
              <h3 className="font-semibold text-foreground">{d.name}</h3>
              <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{d.description}</p>
              <p className="text-xs text-muted-foreground mt-3">Phase {d.phase} · {n} items</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
