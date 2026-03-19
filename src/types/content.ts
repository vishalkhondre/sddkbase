export interface ContentItem {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  roles: string[];
  tools: string[];
  contentType: string;
  status: 'draft' | 'published';
  lastUpdated: string;
  author: string;
  featured?: boolean;
  thumbnail?: string;
  attachments?: string[];
  relatedSlugs?: string[];
  journeyStage?: string;
  learningPath?: string;
  order?: number;
  category?: string;
  body: string;
  filePath: string;
}

export interface ContentItemMeta extends Omit<ContentItem, 'body'> {}

export interface LearningPath {
  name: string;
  description: string;
  slugs: string[];
}
