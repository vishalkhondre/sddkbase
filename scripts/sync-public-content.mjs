/**
 * Copy repo content/ into public/content for static export (Next.js output).
 * Skips if content/ is missing. Safe to run on Windows (no symlink required).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const src = path.join(root, 'content');
const dest = path.join(root, 'public', 'content');

function copyRecursive(from, to) {
  if (!fs.existsSync(from)) {
    console.warn('[sync-public-content] No content/ directory; skipping.');
    return;
  }
  fs.mkdirSync(to, { recursive: true });
  for (const name of fs.readdirSync(from, { withFileTypes: true })) {
    if (name.name === 'metadata') {
      continue;
    }
    const fp = path.join(from, name.name);
    const tp = path.join(to, name.name);
    if (name.isDirectory()) {
      copyRecursive(fp, tp);
    } else {
      fs.copyFileSync(fp, tp);
    }
  }
  console.log('[sync-public-content] Copied content/ → public/content/');
}

copyRecursive(src, dest);
