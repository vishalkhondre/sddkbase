import { z } from 'zod';

export const contentItemSchema = z.object({
  title: z.string().min(1),
  slug: z.string().regex(/^B(?:\d{2}|-UX-\d{2})-[a-z0-9]+(?:-[a-z0-9]+)*$/),
  description: z.string().min(1),
  category: z.string().min(1),
  roles: z.array(z.string().min(1)).min(1),
  branch: z.number().int().min(0).max(16),
  phase: z.number().int().min(0).max(4),
  format: z.enum(['docx', 'pptx', 'html', 'png']),
  file: z.string().min(1),
  status: z.enum(['published', 'coming-soon']),
  tags: z.array(z.string()).optional(),
  featured: z.boolean().optional(),
  date_published: z.string().optional(),
  date_updated: z.string().optional(),
  related: z.array(z.string()).optional(),
  source: z.enum(['engineering-platform', 'ai-sdlc-project']).optional(),
  author: z.string().optional(),
  /** Repo-relative path to an HTML fragment for inline reading (e.g. content/sdd/B15-overview.html). */
  html_file: z.string().min(1).optional(),
  /** Repo-relative PNG (or image) path for card thumbnails and iframe fallback on detail pages. */
  thumbnail: z.string().min(1).optional(),
  /** For `format: html` standalone embeds: minimum iframe height in px (default 600 in UI). */
  iframe_min_height_px: z.number().int().min(400).max(2000).optional(),
});

export type ContentItemRecord = z.infer<typeof contentItemSchema>;
