import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { EmptyState } from '@/components/EmptyState';
import { loadCatalogConfig } from '@/lib/catalog/load-config';

export const metadata: Metadata = {
  title: 'Learning Paths',
  description: 'Curated learning paths by role.',
};

function audienceLabel(
  roles: { slug: string; name: string }[],
  audienceSlug: string | undefined
): string | undefined {
  if (!audienceSlug) return undefined;
  return roles.find((r) => r.slug === audienceSlug)?.name ?? audienceSlug;
}

export default function LearningPathsPage() {
  const { learningPaths, roles } = loadCatalogConfig();

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Learning Paths' }]} />
      <h1 className="text-3xl font-bold text-foreground mb-2">Learning Paths</h1>
      <p className="text-muted-foreground mb-8">
        Follow curated sequences tailored to your role.
      </p>

      {learningPaths.length === 0 ? (
        <EmptyState
          title="No learning paths yet"
          message="Define paths in config/learning-paths.json."
          actionLabel="Explore catalog"
          actionHref="/explore"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {learningPaths.map((lp) => {
            const itemCount = lp.stages.reduce((n, s) => n + s.items.length, 0);
            const audience = audienceLabel(roles, lp.audience);
            return (
              <Link
                key={lp.role}
                href={`/learning-paths/${lp.role}`}
                className="block bg-card text-card-foreground rounded-card border border-border p-card hover:border-primary hover:shadow-md transition-all duration-200"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">{lp.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{lp.description}</p>
                <div className="flex flex-wrap gap-2 items-center text-xs">
                  {audience ? (
                    <span className="inline-flex rounded-full bg-muted px-2.5 py-0.5 font-medium text-muted-foreground">
                      {audience}
                    </span>
                  ) : null}
                  {lp.duration ? (
                    <span className="text-muted-foreground">{lp.duration}</span>
                  ) : null}
                  <span className="text-muted-foreground">
                    {itemCount} {itemCount === 1 ? 'item' : 'items'}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
