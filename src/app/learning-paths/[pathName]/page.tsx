import fs from 'fs';
import path from 'path';
import { getAllContent } from '@/lib/content';
import type { LearningPath } from '@/types/content';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Card } from '@/components/Card';
import { EmptyState } from '@/components/EmptyState';

interface PageProps {
  params: Promise<{ pathName: string }>;
}

function getLearningPaths(): LearningPath[] {
  const filePath = path.join(process.cwd(), 'metadata', 'learning-paths.json');
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw) as LearningPath[];
}

export async function generateStaticParams() {
  const paths = getLearningPaths();
  return paths.map((lp) => ({ pathName: lp.name }));
}

export default async function LearningPathDetailPage({ params }: PageProps) {
  const { pathName } = await params;
  const paths = getLearningPaths();
  const lp = paths.find((p) => p.name === pathName);

  if (!lp) {
    return (
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
        <EmptyState
          title="Learning path not found"
          message="This learning path does not exist."
          actionLabel="View all learning paths"
          actionHref="/learning-paths"
        />
      </div>
    );
  }

  const allContent = await getAllContent();
  const resolvedItems = lp.slugs
    .map((slug) => allContent.find((c) => c.slug === slug))
    .filter(Boolean);

  const pathLabel = lp.name
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Learning Paths', href: '/learning-paths' },
          { label: pathLabel },
        ]}
      />
      <h1 className="text-3xl font-bold text-slate-900 mb-2">{pathLabel}</h1>
      <p className="text-muted mb-8">{lp.description}</p>

      {resolvedItems.length === 0 ? (
        <EmptyState
          title="No content in this path"
          message="The content items for this learning path have not been published yet."
        />
      ) : (
        <div className="space-y-4">
          {resolvedItems.map((item, index) => (
            <div key={item!.slug} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>
              <div className="flex-1">
                <Card
                  slug={item!.slug}
                  title={item!.title}
                  summary={item!.summary}
                  tags={item!.tags}
                  contentType={item!.contentType}
                  roles={item!.roles}
                  lastUpdated={item!.lastUpdated}
                  thumbnail={item!.thumbnail}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
