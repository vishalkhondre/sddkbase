import Link from 'next/link';
import type { ContentItemRecord } from '@/lib/schemas/content-item';
import { repoPathToPublicUrl } from '@/lib/catalog/repo-path-to-url';

interface Props {
  /** Up to three items; caller selects by `featured: true` in metadata (see home page). */
  items: ContentItemRecord[];
}

export function FeaturedContent({ items }: Props) {
  if (items.length === 0) return null;

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

  return (
    <section className="mb-section">
      <h2 className="text-2xl font-bold text-foreground mb-6">Featured</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {items.map((item) => {
          const thumb = item.thumbnail ? `${basePath}${repoPathToPublicUrl(item.thumbnail)}` : null;
          return (
            <Link
              key={item.slug}
              href={`${basePath}/content/${item.slug}`}
              className="block overflow-hidden rounded-card border border-border hover:border-primary transition-colors"
            >
              {thumb && (
                <div className="aspect-video overflow-hidden bg-muted">
                  <img src={thumb} alt={item.title} className="h-full w-full object-cover" />
                </div>
              )}
              <div className="p-4">
                <span className="text-xs text-muted-foreground">{item.category}</span>
                <h3 className="font-semibold text-foreground mt-1 line-clamp-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{item.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
