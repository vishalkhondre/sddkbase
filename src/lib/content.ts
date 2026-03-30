import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { markdownToSafeHtml } from '@/lib/markdown-to-html';
import type { ContentItem, ContentItemMeta } from '@/types/content';
import { validateFrontmatter } from '@/lib/validation';
import { loadCatalogConfig } from '@/lib/catalog/load-config';
import { loadAllContentItems } from '@/lib/catalog/load-metadata';
import type { ContentItemRecord } from '@/lib/schemas/content-item';
import { repoPathToPublicUrl } from '@/lib/catalog/repo-path-to-url';

const CONTENT_DIR = path.join(process.cwd(), 'content');

function getSlugFromFilename(filename: string): string {
  return path.basename(filename, path.extname(filename));
}

function findMarkdownFiles(dir: string): string[] {
  const files: string[] = [];
  if (!fs.existsSync(dir)) return files;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.name === 'metadata') {
      continue;
    }
    if (entry.isDirectory()) {
      files.push(...findMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'home-intro.md') {
      files.push(fullPath);
    }
  }
  return files;
}

function catalogRecordToContentItem(record: ContentItemRecord): ContentItem {
  const publicFile = `/${record.file}`.replace(/\/+/g, '/');
  const lastUpdated = record.date_updated ?? record.date_published ?? '';
  return {
    slug: record.slug,
    title: record.title,
    summary: record.description,
    tags: record.tags ?? [],
    roles: record.roles,
    tools: [],
    contentType: record.category,
    status: 'published',
    lastUpdated,
    author: record.author ?? 'Platform Engineering',
    featured: record.featured ?? false,
    thumbnail: record.thumbnail ? repoPathToPublicUrl(record.thumbnail) : undefined,
    attachments: record.status === 'published' ? [publicFile] : undefined,
    relatedSlugs: record.related,
    journeyStage: undefined,
    learningPath: undefined,
    order: undefined,
    category: record.category,
    body: `<p class="text-muted-foreground text-sm">Delivered as <strong>${record.format}</strong>. <a class="text-primary underline" href="/content/${record.slug}">Open detail page</a> for download or embed.</p>`,
    filePath: path.join('content', 'metadata', `${record.slug}.json`),
  };
}

/**
 * Published Markdown pages under content/ (excludes content/metadata/).
 */
async function loadMarkdownContentItems(): Promise<ContentItem[]> {
  const files = findMarkdownFiles(CONTENT_DIR);
  const items: ContentItem[] = [];
  const slugMap = new Map<string, string[]>();

  for (const filePath of files) {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(fileContent);
    const relativePath = path.relative(process.cwd(), filePath);
    const slug = getSlugFromFilename(filePath);

    const existing = slugMap.get(slug) || [];
    existing.push(relativePath);
    slugMap.set(slug, existing);

    const validation = validateFrontmatter(data, relativePath);
    if (!validation.valid) {
      for (const error of validation.errors) {
        console.warn(`[content] Skipping ${relativePath}: ${error}`);
      }
      continue;
    }

    for (const warning of validation.warnings) {
      console.warn(`[content] ${warning}`);
    }

    if (data.status !== 'published') {
      console.warn(`[content] Skipping draft: ${relativePath}`);
      continue;
    }

    const html = await markdownToSafeHtml(content);

    items.push({
      slug,
      title: data.title,
      summary: data.summary,
      tags: data.tags || [],
      roles: data.roles || [],
      tools: data.tools || [],
      contentType: data.contentType,
      status: data.status,
      lastUpdated: data.lastUpdated,
      author: data.author,
      featured: data.featured || false,
      thumbnail: data.thumbnail,
      attachments: data.attachments,
      relatedSlugs: data.relatedSlugs,
      journeyStage: data.journeyStage,
      learningPath: data.learningPath,
      order: data.order,
      category: data.category,
      body: html,
      filePath: relativePath,
    });
  }

  for (const [slug, paths] of slugMap) {
    if (paths.length > 1) {
      throw new Error(`Duplicate slug "${slug}" found in files: ${paths.join(', ')}`);
    }
  }

  items.sort(
    (a, b) =>
      new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
  );

  return items;
}

/**
 * All discoverable published items: `content/metadata/*.json` (catalog) + Markdown under `content/`.
 * On slug collision, Markdown wins.
 */
export async function getAllContent(): Promise<ContentItem[]> {
  const bundle = loadCatalogConfig();
  const catalogRecords = loadAllContentItems(bundle);
  const fromMetadata = catalogRecords
    .filter((r) => r.status === 'published')
    .map(catalogRecordToContentItem);

  const fromMarkdown = await loadMarkdownContentItems();

  const bySlug = new Map<string, ContentItem>();
  for (const item of fromMetadata) {
    bySlug.set(item.slug, item);
  }
  for (const item of fromMarkdown) {
    bySlug.set(item.slug, item);
  }

  return [...bySlug.values()].sort(
    (a, b) =>
      new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
  );
}

export async function getContentBySlug(slug: string): Promise<ContentItem | null> {
  const allContent = await getAllContent();
  return allContent.find((item) => item.slug === slug) || null;
}

export async function getContentByType(contentType: string): Promise<ContentItem[]> {
  const allContent = await getAllContent();
  return allContent.filter((item) => item.contentType === contentType);
}

export async function getContentByRole(role: string): Promise<ContentItem[]> {
  const allContent = await getAllContent();
  return allContent.filter((item) => item.roles.includes(role));
}

export async function getFeaturedContent(): Promise<ContentItem[]> {
  const allContent = await getAllContent();
  return allContent.filter((item) => item.featured);
}

export function getContentMeta(items: ContentItem[]): ContentItemMeta[] {
  return items.map(({ body, ...meta }) => meta);
}

