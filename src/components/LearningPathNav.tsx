import Link from 'next/link';

interface LearningPathNavProps {
  pathName: string;
  pathLabel: string;
  currentIndex: number;
  totalItems: number;
  prevSlug?: string;
  nextSlug?: string;
}

export function LearningPathNav({
  pathName,
  pathLabel,
  currentIndex,
  totalItems,
  prevSlug,
  nextSlug,
}: LearningPathNavProps) {
  return (
    <div className="bg-blue-50 rounded-lg p-4 my-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-secondary">
            Part of:{' '}
            <Link
              href={`/learning-paths/${pathName}`}
              className="text-primary hover:underline font-medium"
            >
              {pathLabel}
            </Link>
          </p>
          <p className="text-xs text-muted mt-0.5">
            Step {currentIndex + 1} of {totalItems}
          </p>
        </div>
        <div className="flex gap-2">
          {prevSlug ? (
            <Link
              href={`/content/${prevSlug}`}
              className="px-3 py-1.5 text-sm border border-slate-200 rounded bg-white hover:bg-slate-50 transition-colors"
            >
              ← Previous
            </Link>
          ) : (
            <span className="px-3 py-1.5 text-sm border border-slate-100 rounded text-slate-300">
              ← Previous
            </span>
          )}
          {nextSlug ? (
            <Link
              href={`/content/${nextSlug}`}
              className="px-3 py-1.5 text-sm border border-primary rounded bg-primary text-white hover:bg-blue-800 transition-colors"
            >
              Next →
            </Link>
          ) : (
            <span className="px-3 py-1.5 text-sm border border-slate-100 rounded text-slate-300">
              Next →
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
