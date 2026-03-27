import Link from 'next/link';
import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { loadCatalogConfig } from '@/lib/catalog/load-config';
import { loadAllContentItems } from '@/lib/catalog/load-metadata';
import { computeCounts } from '@/lib/catalog/computed-counts';

export const metadata: Metadata = {
  title: 'Roadmap',
  description: 'Delivery phases and catalog progress.',
};

export default function RoadmapPage() {
  const bundle = loadCatalogConfig();
  const items = loadAllContentItems(bundle);
  const counts = computeCounts(items, bundle);

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Roadmap' }]} />
      <h1 className="text-3xl font-bold text-foreground mb-2">Roadmap</h1>
      <p className="text-muted-foreground mb-8">
        Overall: {counts.overall.published} of {counts.overall.total} items published.
      </p>
      <div className="space-y-8">
        {bundle.phases
          .filter((p) => p.number >= 1)
          .map((phase) => {
            const stat = counts.byPhase[phase.number] ?? { total: 0, published: 0 };
            const branches = bundle.branches.filter((b) => b.phase === phase.number);
            const pct = stat.total > 0 ? Math.round((stat.published / stat.total) * 100) : 0;
            return (
              <section
                key={phase.number}
                className="rounded-card border border-border p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h2 className="text-xl font-semibold">
                      Phase {phase.number}: {phase.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">{phase.timeline}</p>
                    <p className="text-xs mt-1 capitalize">Status: {phase.status}</p>
                  </div>
                  <Link
                    href={`/explore?phase=${phase.number}`}
                    className="text-sm font-medium text-primary min-h-[44px] inline-flex items-center"
                  >
                    Open in Explore →
                  </Link>
                </div>
                <p className="text-sm mb-2">
                  {stat.published} / {stat.total} published ({pct}%)
                </p>
                <div className="h-2 rounded-full bg-muted mb-4">
                  <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
                </div>
                <ul className="text-sm text-muted-foreground list-disc pl-5">
                  {branches.map((b) => (
                    <li key={b.number}>
                      Branch {b.number}: {b.name}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
      </div>
    </div>
  );
}
