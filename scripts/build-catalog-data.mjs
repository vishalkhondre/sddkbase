/**
 * Emit public/_data/catalog.json for client-side Explore (search + hydration).
 * Includes metadata files matching B##-*.json and B-UX-##-*.json
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const metaDir = path.join(root, 'content', 'metadata');
const outDir = path.join(root, 'public', '_data');
const outFile = path.join(outDir, 'catalog.json');

const ITEM_PATTERN = /^B(?:\d{2}-.+|-UX-\d{2}-.+)\.json$/i;

function main() {
  if (!fs.existsSync(metaDir)) {
    console.warn('[build-catalog-data] No content/metadata/; writing empty catalog.');
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(outFile, '[]');
    return;
  }
  const slugs = [];
  for (const name of fs.readdirSync(metaDir)) {
    if (!ITEM_PATTERN.test(name)) continue;
    const raw = fs.readFileSync(path.join(metaDir, name), 'utf8');
    try {
      const obj = JSON.parse(raw);
      if (obj && typeof obj.slug === 'string') {
        slugs.push({
          slug: obj.slug,
          title: obj.title,
          description: obj.description,
          category: obj.category,
          roles: obj.roles ?? [],
          branch: obj.branch,
          phase: obj.phase,
          format: obj.format,
          status: obj.status,
          tags: obj.tags ?? [],
          date_published: obj.date_published ?? null,
          thumbnail: obj.thumbnail ?? null,
        });
      }
    } catch {
      console.warn(`[build-catalog-data] Skip invalid JSON: ${name}`);
    }
  }
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(slugs));
  console.log(`[build-catalog-data] Wrote ${slugs.length} items to public/_data/catalog.json`);
}

main();
