/**
 * Integration contract — spec.md §4.2 (metadata JSON beside content under content/metadata/).
 * Runtime validation: {@link contentItemSchema} / {@link ContentItemRecord}.
 */
import type { ContentItemRecord } from '@/lib/schemas/content-item';

export type CategorySlug =
  | 'knowledge-base'
  | 'cheat-sheet'
  | 'constitution'
  | 'governance'
  | 'sop'
  | 'template'
  | 'playbook'
  | 'slides'
  | 'interactive-slides'
  | 'training-material'
  | 'tool-guide'
  | 'blog'
  | 'diagram'
  | 'assessment';

export type RoleSlug =
  | 'product-owner'
  | 'business-analyst'
  | 'developer'
  | 'qa'
  | 'architect'
  | 'scrum-master'
  | 'engineering-manager'
  | 'release-manager'
  | 'support'
  | 'all-roles';

/**
 * Catalog registration type (Zod: {@link ContentItemRecord}) — aligns with PORTAL_SYSTEM_ARCHITECTURE.md.
 * Includes `html_file`, `thumbnail`, `featured`, `source`, plus title, slug, description, category,
 * roles, branch, phase, format, file, status, tags, dates, related, author.
 */
export type ContentItem = ContentItemRecord;
