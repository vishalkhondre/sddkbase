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
    <div className="bg-primary/10 rounded-lg p-4 my-6 border border-border">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            Part of:{' '}
            <Link
              href={`/learning-paths/${pathName}`}
              className="text-primary hover:underline font-medium"
            >
              {pathLabel}
            </Link>
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Step {currentIndex + 1} of {totalItems}
          </p>
        </div>
        <div className="flex gap-2">
          {prevSlug ? (
            <Link
              href={`/content/${prevSlug}`}
              className="px-3 py-1.5 text-sm border border-border rounded-md bg-card hover:bg-muted/80 transition-colors text-foreground"
            >
              ← Previous
            </Link>
          ) : (
            <span className="px-3 py-1.5 text-sm border border-border rounded-md text-muted-foreground/50">
              ← Previous
            </span>
          )}
          {nextSlug ? (
            <Link
              href={`/content/${nextSlug}`}
              className="px-3 py-1.5 text-sm border border-primary rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Next →
            </Link>
          ) : (
            <span className="px-3 py-1.5 text-sm border border-border rounded-md text-muted-foreground/50">
              Next →
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
