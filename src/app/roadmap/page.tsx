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
        Overall: {counts.overall.published} of {counts.overall.total} catalog items published
        {counts.overall.published === counts.overall.total && counts.overall.total > 0 ? (
          <span className="text-success font-medium"> — complete</span>
        ) : null}
        .
      </p>
      <div className="space-y-8">
        {bundle.phases
          .filter((p) => p.number >= 0)
          .map((phase) => {
            const stat = counts.byPhase[phase.number] ?? { total: 0, published: 0 };
            const branches = bundle.branches.filter((b) => b.phase === phase.number);
            const pct = stat.total > 0 ? Math.round((stat.published / stat.total) * 100) : 0;
            const phaseComplete = stat.total > 0 && stat.published === stat.total;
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
                    <p className="text-xs mt-1 capitalize">
                      Status: {phase.status}
                      {phaseComplete ? (
                        <span className="text-success font-medium normal-case"> — all items published</span>
                      ) : null}
                    </p>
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
                <ul className="grid gap-2 sm:grid-cols-2">
                  {branches.map((b) => {
                    const modItems = items.filter((i) => i.branch === b.number);
                    const pub = modItems.filter((i) => i.status === 'published').length;
                    const tot = modItems.length;
                    const moduleComplete = tot > 0 && pub === tot;
                    return (
                      <li
                        key={b.number}
                        className="rounded-md border border-border bg-card px-3 py-2.5 text-sm flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <span className="text-foreground font-medium">
                          M{b.number}: {b.name}
                        </span>
                        <span
                          className={
                            moduleComplete
                              ? 'text-success font-medium shrink-0'
                              : 'text-muted-foreground shrink-0'
                          }
                        >
                          {tot === 0
                            ? 'No catalog items'
                            : moduleComplete
                              ? `Complete (${pub}/${tot})`
                              : `${pub} / ${tot} published`}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
      </div>
    </div>
  );
}
