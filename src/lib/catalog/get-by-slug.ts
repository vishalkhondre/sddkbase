import { loadCatalogConfig } from '@/lib/catalog/load-config';
import { loadAllContentItems } from '@/lib/catalog/load-metadata';
import type { ContentItemRecord } from '@/lib/schemas/content-item';

export function getCatalogItemBySlug(slug: string): ContentItemRecord | null {
  const bundle = loadCatalogConfig();
  const items = loadAllContentItems(bundle);
  return items.find((i) => i.slug === slug) ?? null;
}

export function getAllCatalogItems(): ContentItemRecord[] {
  const bundle = loadCatalogConfig();
  return loadAllContentItems(bundle);
}
