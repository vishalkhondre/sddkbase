import { getAllContent, getContentBySlug, getContentMeta } from '@/lib/content';
import { getVocabularies, getVocabularyLabel } from '@/lib/vocabularies';
import { Breadcrumb } from '@/components/Breadcrumb';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { CardGrid } from '@/components/CardGrid';
import { LearningPathNav } from '@/components/LearningPathNav';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCatalogItemBySlug, getAllCatalogItems } from '@/lib/catalog/get-by-slug';
import { loadCatalogConfig } from '@/lib/catalog/load-config';
import { findLearningPathNavContext } from '@/lib/catalog/learning-path-context';
import { resolveRelatedItems } from '@/lib/catalog/related';
import { ContentDetail } from '@/components/content/ContentDetail';
import { getCatalogContentSlugs } from '@/lib/catalog/static-paths';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const md = await getAllContent();
  const catalog = getCatalogContentSlugs();
  const slugSet = new Set([...md.map((m) => m.slug), ...catalog]);
  return [...slugSet].map((slug) => ({ slug }));
}

export default async function ContentDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const catalogItem = getCatalogItemBySlug(slug);
  if (catalogItem) {
    const bundle = loadCatalogConfig();
    const all = getAllCatalogItems();
    const related = resolveRelatedItems(catalogItem, all);
    const learningPathNav = findLearningPathNavContext(bundle, slug);
    return (
      <ContentDetail
        item={catalogItem}
        bundle={bundle}
        related={related}
        learningPathNav={learningPathNav}
      />
    );
  }

  const item = await getContentBySlug(slug);
  if (!item) {
    notFound();
  }

  const vocabularies = getVocabularies();
  const typeLabel = getVocabularyLabel(
    vocabularies.contentTypes,
    item.contentType
  );

  const bundle = loadCatalogConfig();
  const learningPathInfo = findLearningPathNavContext(bundle, slug);

  let relatedItems: Awaited<ReturnType<typeof getContentMeta>> = [];
  if (item.relatedSlugs && item.relatedSlugs.length > 0) {
    const allContent = await getAllContent();
    const related = allContent.filter((c) => item.relatedSlugs!.includes(c.slug));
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
          <h1 className="text-3xl font-bold text-foreground mb-4">{item.title}</h1>

          <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
            <span>By {item.author}</span>
            <span>·</span>
            <span>{new Date(item.lastUpdated).toLocaleDateString()}</span>
            <span>·</span>
            <span className="px-2 py-0.5 bg-primary/15 text-primary rounded text-xs font-medium">
              {typeLabel}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {item.roles.map((role) => (
              <span
                key={role}
                className="px-2 py-0.5 text-xs bg-muted text-muted-foreground rounded"
              >
                {getVocabularyLabel(vocabularies.roles, role)}
              </span>
            ))}
            {item.tools.map((tool) => (
              <span
                key={tool}
                className="px-2 py-0.5 text-xs bg-success/15 text-success rounded"
              >
                {getVocabularyLabel(vocabularies.tools, tool)}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <Link
                key={tag}
                href={`/explore?q=${encodeURIComponent(tag)}`}
                className="px-2 py-0.5 text-xs bg-warning/15 text-warning rounded hover:bg-warning/25 transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        </header>

        <MarkdownRenderer html={item.body} />

        {item.attachments && item.attachments.length > 0 && (
          <section className="mt-8 p-4 bg-muted rounded-lg border border-border">
            <h2 className="text-lg font-semibold mb-3 text-foreground">Downloads</h2>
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

      {relatedItems.length > 0 && (
        <section className="mt-section">
          <h2 className="text-2xl font-bold text-foreground mb-6">Related Content</h2>
          <CardGrid items={relatedItems} />
        </section>
      )}
    </div>
  );
}
