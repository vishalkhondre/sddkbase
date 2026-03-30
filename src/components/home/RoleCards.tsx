import Link from 'next/link';
import type { CatalogBundle } from '@/lib/catalog/load-config';
import type { ComputedCounts } from '@/lib/catalog/computed-counts';

interface Props {
  roles: CatalogBundle['roles'];
  counts: ComputedCounts;
}

export function RoleCards({ roles, counts }: Props) {
  const visible = roles
    .filter((r) => !r.hidden && !r.hideOnHome)
    .sort((a, b) => a.order - b.order);

  return (
    <section className="mb-section">
      <h2 className="text-2xl font-bold text-foreground mb-6">Find content for your role</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {visible.map((r) => {
          const n = counts.byRole[r.slug] ?? 0;
          const label = r.label ? `${r.label} ` : '';
          return (
            <Link
              key={r.slug}
              href={`/explore?role=${encodeURIComponent(r.slug)}`}
              className="block rounded-card border border-border p-4 hover:border-primary transition-colors"
            >
              <span className="text-xs text-muted-foreground">{label}</span>
              <h3 className="font-semibold text-foreground">{r.name}</h3>
              <p className="text-xs text-muted-foreground mt-2">{n} items</p>
              <span className="text-xs text-primary mt-2 inline-block">View curated content →</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
