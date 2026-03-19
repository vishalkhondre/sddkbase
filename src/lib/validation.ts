import { z } from 'zod';
import type { VocabularyEntry } from '@/types/vocabularies';

const CONTENT_TYPES = [
  'training-material', 'knowledge-base', 'sop', 'cheat-sheet',
  'constitution', 'template', 'tool-guide', 'playbook', 'blog',
  'slides', 'diagram-asset',
] as const;

const JOURNEY_STAGES = [
  'getting-started', 'standards', 'design', 'specification',
  'planning', 'development', 'testing', 'release', 'support',
] as const;

export const contentFrontmatterSchema = z.object({
  title: z.string().min(1).max(150),
  summary: z.string().min(1).max(200),
  tags: z.array(z.string()).min(1),
  roles: z.array(z.string()).min(1),
  tools: z.array(z.string()),
  contentType: z.enum(CONTENT_TYPES),
  status: z.enum(['draft', 'published']),
  lastUpdated: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: 'Must be a valid ISO 8601 date',
  }),
  author: z.string().min(1),
  featured: z.boolean().optional().default(false),
  thumbnail: z.string().optional(),
  attachments: z.array(z.string()).optional(),
  relatedSlugs: z.array(z.string()).optional(),
  journeyStage: z.enum(JOURNEY_STAGES).optional(),
  learningPath: z.string().optional(),
  order: z.number().positive().optional(),
  category: z.string().optional(),
});

export type ContentFrontmatter = z.infer<typeof contentFrontmatterSchema>;

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export function validateFrontmatter(
  data: Record<string, unknown>,
  filePath: string,
  vocabularies?: {
    tags?: VocabularyEntry[];
    roles?: VocabularyEntry[];
    tools?: VocabularyEntry[];
  }
): ValidationResult {
  const result: ValidationResult = { valid: true, errors: [], warnings: [] };

  const parsed = contentFrontmatterSchema.safeParse(data);
  if (!parsed.success) {
    result.valid = false;
    for (const issue of parsed.error.issues) {
      result.errors.push(`${filePath}: ${issue.path.join('.')}: ${issue.message}`);
    }
    return result;
  }

  // Check vocabulary values - warn but don't fail
  if (vocabularies) {
    const fm = parsed.data;
    if (vocabularies.tags) {
      const knownTagIds = new Set(vocabularies.tags.map((t) => t.id));
      for (const tag of fm.tags) {
        if (!knownTagIds.has(tag)) {
          result.warnings.push(`${filePath}: Unknown tag "${tag}" not in controlled vocabulary`);
        }
      }
    }
    if (vocabularies.roles) {
      const knownRoleIds = new Set(vocabularies.roles.map((r) => r.id));
      for (const role of fm.roles) {
        if (!knownRoleIds.has(role)) {
          result.warnings.push(`${filePath}: Unknown role "${role}" not in controlled vocabulary`);
        }
      }
    }
    if (vocabularies.tools) {
      const knownToolIds = new Set(vocabularies.tools.map((t) => t.id));
      for (const tool of fm.tools) {
        if (!knownToolIds.has(tool)) {
          result.warnings.push(`${filePath}: Unknown tool "${tool}" not in controlled vocabulary`);
        }
      }
    }
  }

  return result;
}

export function detectDuplicateSlugs(
  slugMap: Map<string, string[]>
): string[] {
  const errors: string[] = [];
  for (const [slug, files] of slugMap) {
    if (files.length > 1) {
      errors.push(
        `Duplicate slug "${slug}" found in files: ${files.join(', ')}`
      );
    }
  }
  return errors;
}
