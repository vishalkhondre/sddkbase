import { loadCatalogConfig } from '@/lib/catalog/load-config';
import { loadAllContentItems } from '@/lib/catalog/load-metadata';

export function getCatalogContentSlugs(): string[] {
  const bundle = loadCatalogConfig();
  const items = loadAllContentItems(bundle);
  return items.map((i) => i.slug);
}
