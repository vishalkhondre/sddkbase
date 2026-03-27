import type { ContentItemRecord } from '@/lib/schemas/content-item';
import { ExploreContentCard } from '@/components/explore/ExploreContentCard';
import { ExploreEmpty } from '@/components/explore/ExploreEmpty';

interface Props {
  items: ContentItemRecord[];
  basePath: string;
}

export function ExploreContentGrid({ items, basePath }: Props) {
  if (items.length === 0) {
    return <ExploreEmpty />;
  }
  return (
    <div>
      <p className="text-sm text-muted-foreground mb-4">
        Showing {items.length} {items.length === 1 ? 'item' : 'items'}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <ExploreContentCard key={item.slug} item={item} basePath={basePath} />
        ))}
      </div>
    </div>
  );
}
