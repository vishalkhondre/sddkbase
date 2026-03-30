import Link from 'next/link';
import type { ComputedCounts } from '@/lib/catalog/computed-counts';
import type { CatalogBundle } from '@/lib/catalog/load-config';

interface Props {
  site: CatalogBundle['site'];
  counts: ComputedCounts;
}

export function HeroSection({ site, counts }: Props) {
  return (
    <section className="mb-section rounded-card border border-border bg-gradient-to-br from-primary/5 to-transparent p-8 md:p-10">
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">{site.name}</h1>
      <p className="text-lg text-secondary font-medium mb-2">{site.tagline}</p>
      <p className="text-sm font-medium text-foreground mb-2">
        {counts.overall.published} published {counts.overall.published === 1 ? 'resource' : 'resources'}{' '}
        in the catalog
        {counts.overall.total > counts.overall.published
          ? ` (${counts.overall.total - counts.overall.published} coming soon)`
          : ''}
        .
      </p>
      <p className="text-muted-foreground mb-6 max-w-3xl">{site.description}</p>
      <div className="flex flex-wrap gap-4">
        <Link
          href="/explore"
          className="inline-flex min-h-[44px] items-center px-5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90"
        >
          Explore content
        </Link>
        <Link
          href="/roadmap"
          className="inline-flex min-h-[44px] items-center px-5 rounded-md border border-border text-sm font-medium hover:bg-muted"
        >
          View roadmap
        </Link>
      </div>
    </section>
  );
}
