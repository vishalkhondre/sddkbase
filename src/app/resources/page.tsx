import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { ResourceCard } from '@/components/resources/ResourceCard';
import { loadResourcesConfig } from '@/lib/catalog/load-resources';

export const metadata: Metadata = {
  title: 'External Resources',
  description:
    'Essential tools, documentation, and reference material for AI-accelerated development.',
};

export default function ResourcesPage() {
  const { resources } = loadResourcesConfig();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Resources' }]} />
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-foreground mb-2">External Resources</h1>
        <p className="text-muted-foreground max-w-3xl">
          Essential tools, documentation, and reference material for AI-accelerated development.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resources.map((r) => (
          <ResourceCard key={r.slug} resource={r} basePath={basePath} />
        ))}
      </div>
    </div>
  );
}
