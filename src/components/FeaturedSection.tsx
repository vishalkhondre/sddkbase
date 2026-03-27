import type { ContentItemMeta } from '@/types/content';
import { CardGrid } from '@/components/CardGrid';

interface FeaturedSectionProps {
  items: ContentItemMeta[];
}

export function FeaturedSection({ items }: FeaturedSectionProps) {
  if (items.length === 0) return null;

  return (
    <section className="mb-section">
      <h2 className="text-2xl font-bold text-foreground mb-6">Featured</h2>
      <CardGrid items={items} />
    </section>
  );
}
