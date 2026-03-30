/**
 * Build-time Flexsearch document index → public/_data/search-index.json.
 * Explore currently filters in-memory; this artifact supports future client-side index hydration.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import FlexSearch from 'flexsearch';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const metaDir = path.join(root, 'content', 'metadata');
const outDir = path.join(root, 'public', '_data');
const outFile = path.join(outDir, 'search-index.json');
const ITEM_PATTERN = /^B(?:\d{2}-.+|-UX-\d{2}-.+)\.json$/i;

function loadItems() {
  if (!fs.existsSync(metaDir)) return [];
  const items = [];
  for (const name of fs.readdirSync(metaDir)) {
    if (!ITEM_PATTERN.test(name)) continue;
    try {
      const obj = JSON.parse(fs.readFileSync(path.join(metaDir, name), 'utf8'));
      if (obj?.slug && obj?.title) items.push(obj);
    } catch {
      /* skip */
    }
  }
  return items;
}

async function main() {
  const items = loadItems();
  const index = new FlexSearch.Document({
    document: {
      id: 'slug',
      index: ['title', 'description', 'tags'],
      store: ['title', 'slug', 'description', 'category', 'tags'],
    },
    tokenize: 'forward',
  });

  for (const item of items) {
    index.add({
      slug: item.slug,
      title: item.title ?? '',
      description: item.description ?? '',
      category: item.category ?? '',
      tags: Array.isArray(item.tags) ? item.tags.join(' ') : '',
    });
  }

  fs.mkdirSync(outDir, { recursive: true });
  const flexsearch = {};
  await index.export((key, value) => {
    flexsearch[String(key)] = value;
  });
  fs.writeFileSync(outFile, JSON.stringify({ version: 1, flexsearch }));
  console.log(`[build-search-index] Wrote ${items.length} docs to ${path.relative(root, outFile)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
