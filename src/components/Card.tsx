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
      className="block bg-white rounded-card border border-slate-200 hover:border-primary hover:shadow-md transition-all duration-200 overflow-hidden"
    >
      {thumbnail && (
        <div className="aspect-video bg-slate-100 overflow-hidden">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-card">
        <div className="flex items-center gap-2 mb-2">
          <span className="inline-block px-2 py-0.5 text-xs font-medium bg-blue-100 text-primary rounded">
            {contentType.replace('-', ' ')}
          </span>
          <span className="text-xs text-muted">
            {new Date(lastUpdated).toLocaleDateString()}
          </span>
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-1 line-clamp-2">
          {title}
        </h3>
        <p className="text-sm text-secondary mb-3 line-clamp-2">{summary}</p>
        <div className="flex flex-wrap gap-1">
          {roles.slice(0, 3).map((role) => (
            <span
              key={role}
              className="px-1.5 py-0.5 text-xs bg-slate-100 text-secondary rounded"
            >
              {role.replace('-', ' ')}
            </span>
          ))}
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-1.5 py-0.5 text-xs bg-amber-50 text-amber-700 rounded"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
