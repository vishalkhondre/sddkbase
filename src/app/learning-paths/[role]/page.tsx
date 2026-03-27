import Link from 'next/link';
import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { EmptyState } from '@/components/EmptyState';
import { loadCatalogConfig } from '@/lib/catalog/load-config';
import { getCatalogItemBySlug } from '@/lib/catalog/get-by-slug';

interface PageProps {
  params: Promise<{ role: string }>;
}

export async function generateStaticParams() {
  const { learningPaths } = loadCatalogConfig();
  return learningPaths.map((lp) => ({ role: lp.role }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { role } = await params;
  const { learningPaths } = loadCatalogConfig();
  const lp = learningPaths.find((p) => p.role === role);
  return { title: lp?.title ?? 'Learning Path' };
}

export default async function LearningPathRolePage({ params }: PageProps) {
  const { role } = await params;
  const bundle = loadCatalogConfig();
  const lp = bundle.learningPaths.find((p) => p.role === role);

  if (!lp) {
    return (
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
        <EmptyState
          title="Learning path not found"
          message="This role path does not exist."
          actionLabel="All learning paths"
          actionHref="/learning-paths"
        />
      </div>
    );
  }

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Learning Paths', href: '/learning-paths' },
          { label: lp.title },
        ]}
      />
      <h1 className="text-3xl font-bold text-foreground mb-2">{lp.title}</h1>
      <p className="text-muted-foreground mb-8">{lp.description}</p>

      <div className="space-y-10">
        {lp.stages.map((stage) => (
          <section key={stage.name}>
            <h2 className="text-xl font-semibold mb-4">{stage.name}</h2>
            <ul className="space-y-3">
              {stage.items.map(({ slug, note }) => {
                const item = getCatalogItemBySlug(slug);
                if (!item) {
                  return (
                    <li
                      key={slug}
                      className="rounded-md border border-dashed border-border p-4 text-muted-foreground"
                    >
                      <span className="font-mono text-xs">{slug}</span> — content coming soon
                    </li>
                  );
                }
                return (
                  <li key={slug}>
                    <Link
                      href={`/content/${item.slug}`}
                      className="block rounded-card border border-border p-4 hover:border-primary"
                    >
                      <div className="flex flex-wrap gap-2 text-xs text-muted-foreground mb-1">
                        <span>{item.category}</span>
                        <span>{item.format}</span>
                        <span>{item.status}</span>
                      </div>
                      <span className="font-medium text-foreground block">{item.title}</span>
                      {note ? (
                        <p className="text-sm text-muted-foreground mt-1.5">{note}</p>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
