import Link from 'next/link';

interface CategoryCardProps {
  contentType: string;
  label: string;
  description?: string;
  count: number;
}

export function CategoryCard({
  contentType,
  label,
  description,
  count,
}: CategoryCardProps) {
  const countLabel = count === 1 ? 'item' : 'items';

  return (
    <Link
      href={`/category/${contentType}`}
      className="block bg-card text-card-foreground rounded-card border border-border p-card hover:border-primary hover:shadow-md transition-all duration-200 text-center"
    >
      <h3 className="text-sm font-semibold text-foreground mb-1">{label}</h3>
      {description ? (
        <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
          {description}
        </p>
      ) : null}
      <span className="text-xs font-medium text-primary">
        {count} {countLabel}
      </span>
    </Link>
  );
}
