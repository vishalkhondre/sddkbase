import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { loadCatalogConfig } from '@/lib/catalog/load-config';
import { loadAllContentItems } from '@/lib/catalog/load-metadata';
import { ExploreClient } from '@/app/explore/ExploreClient';

export const metadata: Metadata = {
  title: 'Explore | Engineering Excellence Portal',
  description: 'Filter and search engineering catalog content.',
};

function ExploreFallback() {
  return (
    <div className="text-muted-foreground text-sm py-8">Loading explore filters…</div>
  );
}

export default function ExplorePage() {
  const bundle = loadCatalogConfig();
  const items = loadAllContentItems(bundle);

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Explore' }]} />
      <h1 className="text-3xl font-bold text-foreground mb-2">Explore</h1>
      <p className="text-muted-foreground mb-8">
        Filter by category, role, phase, and more. URL reflects your filters for sharing.
      </p>
      <Suspense fallback={<ExploreFallback />}>
        <ExploreClient initialItems={items} bundle={bundle} />
      </Suspense>
    </div>
  );
}
