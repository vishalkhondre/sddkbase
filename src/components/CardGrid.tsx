import { Card } from '@/components/Card';
import type { ContentItemMeta } from '@/types/content';

interface CardGridProps {
  items: ContentItemMeta[];
}

export function CardGrid({ items }: CardGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((item) => (
        <Card
          key={item.slug}
          slug={item.slug}
          title={item.title}
          summary={item.summary}
          tags={item.tags}
          contentType={item.contentType}
          roles={item.roles}
          lastUpdated={item.lastUpdated}
          thumbnail={item.thumbnail}
        />
      ))}
    </div>
  );
}
