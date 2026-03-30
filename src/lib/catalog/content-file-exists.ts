import fs from 'fs';
import path from 'path';
import type { ContentItemRecord } from '@/lib/schemas/content-item';

export function catalogContentFileExists(item: ContentItemRecord): boolean {
  const abs = path.join(process.cwd(), item.file);
  return fs.existsSync(abs);
}
