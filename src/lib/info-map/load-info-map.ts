import fs from 'fs';
import path from 'path';
import { infoMapConfigSchema, type InfoMapConfig } from '@/lib/schemas/info-map';

export function loadInfoMapConfig(root = path.join(process.cwd(), 'config')): InfoMapConfig {
  const fp = path.join(root, 'info-map.json');
  const raw = JSON.parse(fs.readFileSync(fp, 'utf-8'));
  return infoMapConfigSchema.parse(raw);
}
