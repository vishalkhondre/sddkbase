import Link from 'next/link';

interface CardProps {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  contentType: string;
  roles: string[];
  lastUpdated: string;
  thumbnail?: string;
}

export function Card({
  slug,
  title,
  summary,
  tags,
  contentType,
  roles,
  lastUpdated,
  thumbnail,
}: CardProps) {
  return (
    <Link
      href={`/content/${slug}`}
      className="block bg-card text-card-foreground rounded-card border border-border hover:border-primary hover:shadow-md transition-all duration-200 overflow-hidden"
    >
      {thumbnail && (
        <div className="aspect-video bg-muted overflow-hidden">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-card">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-block px-2 py-0.5 text-xs font-medium bg-accent text-accent-foreground rounded">
            {contentType.replace('-', ' ')}
          </span>
          <span className="text-xs text-muted-foreground">
            {new Date(lastUpdated).toLocaleDateString()}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-1 line-clamp-2">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {summary}
        </p>
        <div className="flex flex-wrap gap-1">
          {roles.slice(0, 3).map((role) => (
            <span
              key={role}
              className="px-1.5 py-0.5 text-xs bg-muted text-muted-foreground rounded"
            >
              {role.replace('-', ' ')}
            </span>
          ))}
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-1.5 py-0.5 text-xs bg-warning/15 text-warning rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
