import fs from 'fs';
import path from 'path';
import { resourcesConfigSchema, type ResourcesConfig } from '@/lib/schemas/config';

export function loadResourcesConfig(
  configRoot = path.join(process.cwd(), 'config')
): ResourcesConfig {
  const fp = path.join(configRoot, 'resources.json');
  const raw = JSON.parse(fs.readFileSync(fp, 'utf-8'));
  return resourcesConfigSchema.parse(raw);
}
