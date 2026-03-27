import fs from 'fs';
import path from 'path';

/** Read repo-relative HTML fragment for inline detail rendering. */
export function readHtmlFragment(relativePath: string): string | null {
  const abs = path.join(process.cwd(), relativePath);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) {
    return null;
  }
  return fs.readFileSync(abs, 'utf-8');
}
