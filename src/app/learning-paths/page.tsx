import type { Metadata } from 'next';
import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import type { LearningPath } from '@/types/content';
import { Breadcrumb } from '@/components/Breadcrumb';
import { EmptyState } from '@/components/EmptyState';

export const metadata: Metadata = {
  title: 'Learning Paths | SDD Knowledge Portal',
  description: 'Follow curated learning paths for Spec-Driven Development.',
};

function getLearningPaths(): LearningPath[] {
  const filePath = path.join(process.cwd(), 'metadata', 'learning-paths.json');
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw) as LearningPath[];
}

export default function LearningPathsPage() {
  const paths = getLearningPaths();

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb
        items={[{ label: 'Home', href: '/' }, { label: 'Learning Paths' }]}
      />
      <h1 className="text-3xl font-bold text-slate-900 mb-2">
        Learning Paths
      </h1>
      <p className="text-muted mb-8">
        Follow curated learning sequences to build your skills step by step.
      </p>

      {paths.length === 0 ? (
        <EmptyState
          title="No learning paths yet"
          message="Learning paths will appear here once they are defined in the repository."
          actionLabel="Browse all content"
          actionHref="/browse"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paths.map((lp) => (
            <Link
              key={lp.name}
              href={`/learning-paths/${lp.name}`}
              className="block bg-white rounded-card border border-slate-200 p-card hover:border-primary hover:shadow-md transition-all duration-200"
            >
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {lp.name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
              </h3>
              <p className="text-sm text-secondary mb-3">{lp.description}</p>
              <p className="text-xs text-muted">
                {lp.slugs.length} {lp.slugs.length === 1 ? 'step' : 'steps'}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
