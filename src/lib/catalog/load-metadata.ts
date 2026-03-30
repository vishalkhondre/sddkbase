import fs from 'fs';
import path from 'path';
import { contentItemSchema, type ContentItemRecord } from '@/lib/schemas/content-item';
import type { CatalogBundle } from '@/lib/catalog/load-config';

/** B-track (B01-*.json) and UX track (B-UX-01-*.json) — keep in sync with build-catalog-data.mjs / build-search-index.mjs */
const ITEM_FILENAME = /^B(?:\d{2}-.+|-UX-\d{2}-.+)\.json$/i;

export interface LoadMetadataOptions {
  metadataDir?: string;
  /** When true, duplicate slugs throw (recommended for CI). Default true. */
  failOnDuplicateSlug?: boolean;
}

function validateAgainstConfig(item: ContentItemRecord, bundle: CatalogBundle): void {
  const categorySlugs = new Set(bundle.categories.map((c) => c.slug));
  if (!categorySlugs.has(item.category)) {
    throw new Error(`Unknown category "${item.category}" for item ${item.slug}`);
  }
  const roleSlugs = new Set(bundle.roles.map((r) => r.slug));
  for (const r of item.roles) {
    if (!roleSlugs.has(r)) {
      throw new Error(`Unknown role "${r}" for item ${item.slug}`);
    }
  }
  const tagIds = new Set(bundle.tags.map((t) => t.id));
  for (const t of item.tags ?? []) {
    if (!tagIds.has(t)) {
      throw new Error(`Unknown tag "${t}" for item ${item.slug} (FR-020 / config/tags.json)`);
    }
  }
}

/**
 * Load catalog items from content/metadata/B##-*.json and B-UX-##-*.json (spec §4).
 */
export function loadAllContentItems(
  bundle: CatalogBundle,
  options: LoadMetadataOptions = {}
): ContentItemRecord[] {
  const metadataDir =
    options.metadataDir ?? path.join(process.cwd(), 'content', 'metadata');
  const failOnDuplicate = options.failOnDuplicateSlug !== false;

  if (!fs.existsSync(metadataDir)) {
    return [];
  }

  const bySlug = new Map<string, ContentItemRecord>();

  for (const name of fs.readdirSync(metadataDir)) {
    if (!ITEM_FILENAME.test(name)) continue;
    const fp = path.join(metadataDir, name);
    if (!fs.statSync(fp).isFile()) continue;

    let raw: unknown;
    try {
      raw = JSON.parse(fs.readFileSync(fp, 'utf-8'));
    } catch {
      console.warn(`[catalog] Invalid JSON skipped: ${name}`);
      continue;
    }

    const parsed = contentItemSchema.safeParse(raw);
    if (!parsed.success) {
      console.warn(`[catalog] Schema invalid for ${name}: ${parsed.error.message}`);
      continue;
    }

    const item = parsed.data;
    validateAgainstConfig(item, bundle);

    if (item.status === 'published' && !item.author) {
      console.warn(`[catalog] Published item "${item.slug}" has no author (constitution VI)`);
    }
    if (item.status === 'published' && !item.date_published) {
      console.warn(`[catalog] Published item "${item.slug}" has no date_published`);
    }

    if (bySlug.has(item.slug)) {
      const msg = `Duplicate catalog slug "${item.slug}" (${name} vs existing)`;
      if (failOnDuplicate) throw new Error(msg);
      console.warn(`[catalog] ${msg} — last file wins`);
    }
    bySlug.set(item.slug, item);
  }

  return [...bySlug.values()];
}
