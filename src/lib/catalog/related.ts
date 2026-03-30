import type { ContentItemRecord } from '@/lib/schemas/content-item';

const MAX_RELATED = 4;

export function resolveRelatedItems(
  item: ContentItemRecord,
  allItems: ContentItemRecord[]
): ContentItemRecord[] {
  const bySlug = new Map(allItems.map((i) => [i.slug, i]));
  const out: ContentItemRecord[] = [];
  for (const s of item.related ?? []) {
    if (out.length >= MAX_RELATED) break;
    const found = bySlug.get(s);
    if (found && found.slug !== item.slug) out.push(found);
  }
  return out;
}
