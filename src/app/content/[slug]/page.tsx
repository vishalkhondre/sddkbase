import { getAllContent, getContentBySlug, getContentMeta } from '@/lib/content';
import { getVocabularies, getVocabularyLabel } from '@/lib/vocabularies';
import { Breadcrumb } from '@/components/Breadcrumb';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { CardGrid } from '@/components/CardGrid';
import { LearningPathNav } from '@/components/LearningPathNav';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import fs from 'fs';
import path from 'path';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const allContent = await getAllContent();
  return allContent.map((item) => ({ slug: item.slug }));
}

export default async function ContentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = await getContentBySlug(slug);

  if (!item) {
    notFound();
  }

  const vocabularies = getVocabularies();
  const typeLabel = getVocabularyLabel(
    vocabularies.contentTypes,
    item.contentType
  );

  // Load learning paths and check if current slug is in any path
  const learningPathsFile = path.join(process.cwd(), 'metadata', 'learning-paths.json');
  let learningPathInfo: {
    pathName: string;
    pathLabel: string;
    currentIndex: number;
    totalItems: number;
    prevSlug?: string;
    nextSlug?: string;
  } | null = null;

  if (fs.existsSync(learningPathsFile)) {
    const learningPaths = JSON.parse(fs.readFileSync(learningPathsFile, 'utf-8'));
    for (const lp of learningPaths) {
      const slugs = (lp.slugs || lp.items || []) as string[];
      const idx = slugs.indexOf(slug);
      if (idx !== -1) {
        const pathLabel = (lp.name as string)
          .replace(/-/g, ' ')
          .replace(/\b\w/g, (c: string) => c.toUpperCase());
        learningPathInfo = {
          pathName: lp.name,
          pathLabel,
          currentIndex: idx,
          totalItems: slugs.length,
          prevSlug: idx > 0 ? slugs[idx - 1] : undefined,
          nextSlug: idx < slugs.length - 1 ? slugs[idx + 1] : undefined,
        };
        break;
      }
    }
  }

  // Resolve related content
  let relatedItems: Awaited<ReturnType<typeof getContentMeta>> = [];
  if (item.relatedSlugs && item.relatedSlugs.length > 0) {
    const allContent = await getAllContent();
    const related = allContent.filter((c) =>
      item.relatedSlugs!.includes(c.slug)
    );
    relatedItems = getContentMeta(related);
  }

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: typeLabel, href: `/category/${item.contentType}` },
          { label: item.title },
        ]}
      />

      <article>
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            {item.title}
          </h1>

          {/* Metadata bar */}
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted mb-4">
            <span>By {item.author}</span>
            <span>·</span>
            <span>{new Date(item.lastUpdated).toLocaleDateString()}</span>
            <span>·</span>
            <span className="px-2 py-0.5 bg-blue-100 text-primary rounded text-xs font-medium">
              {typeLabel}
            </span>
          </div>

          {/* Role and tool badges */}
          <div className="flex flex-wrap gap-2 mb-4">
            {item.roles.map((role) => (
              <span
                key={role}
                className="px-2 py-0.5 text-xs bg-slate-100 text-secondary rounded"
              >
                {getVocabularyLabel(vocabularies.roles, role)}
              </span>
            ))}
            {item.tools.map((tool) => (
              <span
                key={tool}
                className="px-2 py-0.5 text-xs bg-green-50 text-green-700 rounded"
              >
                {getVocabularyLabel(vocabularies.tools, tool)}
              </span>
            ))}
          </div>

          {/* Tags as clickable chips */}
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <Link
                key={tag}
                href={`/browse?tag=${tag}`}
                className="px-2 py-0.5 text-xs bg-amber-50 text-amber-700 rounded hover:bg-amber-100 transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        </header>

        {/* Article body */}
        <MarkdownRenderer html={item.body} />

        {/* Attachments */}
        {item.attachments && item.attachments.length > 0 && (
          <section className="mt-8 p-4 bg-slate-50 rounded-lg">
            <h2 className="text-lg font-semibold mb-3">Downloads</h2>
            <ul className="space-y-2">
              {item.attachments.map((attachment) => (
                <li key={attachment}>
                  <a
                    href={attachment}
                    download
                    className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                  >
                    <span>⬇</span>
                    {attachment.split('/').pop()}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>

      {/* Learning path navigation */}
      {learningPathInfo && (
        <LearningPathNav
          pathName={learningPathInfo.pathName}
          pathLabel={learningPathInfo.pathLabel}
          currentIndex={learningPathInfo.currentIndex}
          totalItems={learningPathInfo.totalItems}
          prevSlug={learningPathInfo.prevSlug}
          nextSlug={learningPathInfo.nextSlug}
        />
      )}

      {/* Related content */}
      {relatedItems.length > 0 && (
        <section className="mt-section">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Related Content
          </h2>
          <CardGrid items={relatedItems} />
        </section>
      )}
    </div>
  );
}
