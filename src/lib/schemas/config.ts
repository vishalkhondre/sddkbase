import { z } from 'zod';

export const siteConfigSchema = z.object({
  name: z.string(),
  tagline: z.string(),
  description: z.string(),
  footer_text: z.string(),
  footer_subtext: z.string(),
  /** When false, hide the Design System external tile on the home category grid. Default true if omitted. */
  show_design_system_card: z.boolean().optional(),
});

export const categoryConfigSchema = z.object({
  slug: z.string(),
  name: z.string(),
  order: z.number(),
  /** When true, omit from home “Browse by category” only (Explore and metadata unchanged). */
  hideOnHome: z.boolean().optional(),
});

export const roleConfigSchema = z.object({
  slug: z.string(),
  name: z.string(),
  label: z.string(),
  order: z.number(),
  hidden: z.boolean().optional(),
  /** When true, omit from home “Find content for your role” only (Explore and counts unchanged). */
  hideOnHome: z.boolean().optional(),
});

export const domainConfigSchema = z.object({
  slug: z.string(),
  name: z.string(),
  description: z.string(),
  branches: z.array(z.number()),
  phase: z.number(),
  color: z.string(),
});

export const phaseConfigSchema = z.object({
  number: z.number(),
  name: z.string(),
  timeline: z.string(),
  status: z.string(),
});

export const branchConfigSchema = z.object({
  number: z.number(),
  name: z.string(),
  directory: z.string(),
  phase: z.number(),
});

export const featuredConfigSchema = z.object({
  slugs: z.array(z.string()),
});

export const learningPathStageItemSchema = z.object({
  slug: z.string(),
  note: z.string().optional(),
});

export const learningPathStageSchema = z.object({
  name: z.string(),
  items: z.array(learningPathStageItemSchema),
});

export const learningPathConfigSchema = z.object({
  role: z.string(),
  title: z.string(),
  description: z.string(),
  audience: z.string().optional(),
  duration: z.string().optional(),
  stages: z.array(learningPathStageSchema),
});

export const tagVocabularyEntrySchema = z.object({
  id: z.string(),
  label: z.string().optional(),
});

export const externalResourceSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  url: z.string().url(),
  tags: z.array(z.string()),
  category: z.string().optional(),
  icon: z.union([z.string().min(1), z.null()]).optional(),
});

export const resourcesConfigSchema = z.object({
  resources: z.array(externalResourceSchema),
});

export type SiteConfig = z.infer<typeof siteConfigSchema>;
export type CategoryConfig = z.infer<typeof categoryConfigSchema>;
export type RoleConfig = z.infer<typeof roleConfigSchema>;
export type DomainConfig = z.infer<typeof domainConfigSchema>;
export type PhaseConfig = z.infer<typeof phaseConfigSchema>;
export type BranchConfig = z.infer<typeof branchConfigSchema>;
export type FeaturedConfig = z.infer<typeof featuredConfigSchema>;
export type LearningPathConfig = z.infer<typeof learningPathConfigSchema>;
export type TagVocabularyEntry = z.infer<typeof tagVocabularyEntrySchema>;
export type ExternalResourceConfig = z.infer<typeof externalResourceSchema>;
export type ResourcesConfig = z.infer<typeof resourcesConfigSchema>;
