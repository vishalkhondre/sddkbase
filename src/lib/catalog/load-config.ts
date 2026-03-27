import fs from 'fs';
import path from 'path';
import { z } from 'zod';
import {
  siteConfigSchema,
  categoryConfigSchema,
  roleConfigSchema,
  domainConfigSchema,
  phaseConfigSchema,
  branchConfigSchema,
  featuredConfigSchema,
  learningPathConfigSchema,
  tagVocabularyEntrySchema,
  type SiteConfig,
  type CategoryConfig,
  type RoleConfig,
  type DomainConfig,
  type PhaseConfig,
  type BranchConfig,
  type FeaturedConfig,
  type LearningPathConfig,
  type TagVocabularyEntry,
} from '@/lib/schemas/config';

export interface CatalogBundle {
  site: SiteConfig;
  categories: CategoryConfig[];
  roles: RoleConfig[];
  domains: DomainConfig[];
  phases: PhaseConfig[];
  branches: BranchConfig[];
  featured: FeaturedConfig;
  learningPaths: LearningPathConfig[];
  tags: TagVocabularyEntry[];
}

function readJson<T>(configRoot: string, file: string, schema: z.ZodType<T>): T {
  const fp = path.join(configRoot, file);
  const raw = JSON.parse(fs.readFileSync(fp, 'utf-8'));
  return schema.parse(raw);
}

export function loadCatalogConfig(configRoot = path.join(process.cwd(), 'config')): CatalogBundle {
  return {
    site: readJson(configRoot, 'site.json', siteConfigSchema),
    categories: readJson(configRoot, 'categories.json', z.array(categoryConfigSchema)),
    roles: readJson(configRoot, 'roles.json', z.array(roleConfigSchema)),
    domains: readJson(configRoot, 'domains.json', z.array(domainConfigSchema)),
    phases: readJson(configRoot, 'phases.json', z.array(phaseConfigSchema)),
    branches: readJson(configRoot, 'branches.json', z.array(branchConfigSchema)),
    featured: readJson(configRoot, 'featured.json', featuredConfigSchema),
    learningPaths: readJson(configRoot, 'learning-paths.json', z.array(learningPathConfigSchema)),
    tags: readJson(configRoot, 'tags.json', z.array(tagVocabularyEntrySchema)),
  };
}
