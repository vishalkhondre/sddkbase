import { z } from 'zod';

export const infoMapItemSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  category: z.string().min(1),
});

export const infoMapGroupSchema = z.object({
  name: z.string().min(1),
  items: z.array(infoMapItemSchema),
});

export const infoMapBranchSchema = z.object({
  number: z.number().int(),
  name: z.string().min(1),
  groups: z.array(infoMapGroupSchema).optional().default([]),
  items: z.array(infoMapItemSchema).optional().default([]),
});

export const infoMapDomainSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  color: z.string().min(1),
  phase: z.number().int(),
  branches: z.array(infoMapBranchSchema),
});

export const infoMapConfigSchema = z.object({
  domains: z.array(infoMapDomainSchema),
});

export type InfoMapConfig = z.infer<typeof infoMapConfigSchema>;
export type InfoMapDomain = z.infer<typeof infoMapDomainSchema>;
export type InfoMapBranch = z.infer<typeof infoMapBranchSchema>;
export type InfoMapGroup = z.infer<typeof infoMapGroupSchema>;
export type InfoMapItem = z.infer<typeof infoMapItemSchema>;
