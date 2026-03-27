import Link from 'next/link';
import type { ContentItemRecord } from '@/lib/schemas/content-item';
import { repoPathToPublicUrl } from '@/lib/catalog/repo-path-to-url';

interface Props {
  item: ContentItemRecord;
  basePath: string;
}

export function ExploreContentCard({ item, basePath }: Props) {
  const href = `${basePath}/content/${item.slug}`;
  const thumb = item.thumbnail ? `${basePath}${repoPathToPublicUrl(item.thumbnail)}` : null;
  return (
    <Link
      href={href}
      className="block overflow-hidden rounded-card border border-border bg-card hover:border-primary transition-colors min-h-[44px]"
    >
      {thumb && (
        <div className="aspect-video overflow-hidden bg-muted">
          <img src={thumb} alt={item.title} className="h-full w-full object-cover" />
        </div>
      )}
      <div className="p-4">
      <div className="flex flex-wrap gap-2 mb-2">
        <span className="text-xs font-medium px-2 py-0.5 rounded bg-muted text-muted-foreground">
          {item.category}
        </span>
        <span className="text-xs px-2 py-0.5 rounded bg-secondary/15 text-secondary-foreground">
          {item.format}
        </span>
        <span className="text-xs px-2 py-0.5 rounded border border-border">
          {item.status === 'published' ? 'Published' : 'Coming soon'}
        </span>
      </div>
      <h3 className="font-semibold text-foreground mb-1 line-clamp-2">{item.title}</h3>
      <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
      </div>
    </Link>
  );
}
