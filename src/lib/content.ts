import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import rehypeStringify from 'rehype-stringify';
import type { ContentItem, ContentItemMeta } from '@/types/content';
import { validateFrontmatter } from '@/lib/validation';

const CONTENT_DIR = path.join(process.cwd(), 'content');

function getSlugFromFilename(filename: string): string {
  return path.basename(filename, path.extname(filename));
}

async function renderMarkdown(content: string): Promise<string> {
  const result = await remark()
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSanitize)
    .use(rehypeStringify)
    .process(content);
  return result.toString();
}

function findMarkdownFiles(dir: string): string[] {
  const files: string[] = [];
  if (!fs.existsSync(dir)) return files;

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...findMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'home-intro.md') {
      files.push(fullPath);
    }
  }
  return files;
}

export async function getAllContent(): Promise<ContentItem[]> {
  const files = findMarkdownFiles(CONTENT_DIR);
  const items: ContentItem[] = [];
  const slugMap = new Map<string, string[]>();

  for (const filePath of files) {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data, content } = matter(fileContent);
    const relativePath = path.relative(process.cwd(), filePath);
    const slug = getSlugFromFilename(filePath);

    // Track slugs for duplicate detection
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

    const html = await renderMarkdown(content);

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

  // Check for duplicate slugs
  for (const [slug, files] of slugMap) {
    if (files.length > 1) {
      throw new Error(
        `Duplicate slug "${slug}" found in files: ${files.join(', ')}`
      );
    }
  }

  // Sort by lastUpdated descending
  items.sort(
    (a, b) =>
      new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime()
  );

  return items;
}

export async function getContentBySlug(
  slug: string
): Promise<ContentItem | null> {
  const allContent = await getAllContent();
  return allContent.find((item) => item.slug === slug) || null;
}

export async function getContentByType(
  contentType: string
): Promise<ContentItem[]> {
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

export async function getHomeIntro(): Promise<string> {
  const introPath = path.join(CONTENT_DIR, 'home-intro.md');
  if (!fs.existsSync(introPath)) return '';
  const content = fs.readFileSync(introPath, 'utf-8');
  return renderMarkdown(content);
}
