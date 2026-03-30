import Link from 'next/link';
import type { ContentItemRecord } from '@/lib/schemas/content-item';
import type { CatalogBundle } from '@/lib/catalog/load-config';
import type { LearningPathNavContext } from '@/lib/catalog/learning-path-context';
import { Breadcrumb } from '@/components/Breadcrumb';
import { DownloadButton } from '@/components/content/DownloadButton';
import { HtmlEmbed } from '@/components/content/HtmlEmbed';
import { HtmlEmbedWithFallback } from '@/components/content/HtmlEmbedWithFallback';
import { repoPathToPublicUrl } from '@/lib/catalog/repo-path-to-url';
import { LearningPathNav } from '@/components/LearningPathNav';
import { catalogContentFileExists } from '@/lib/catalog/content-file-exists';
import { htmlCompanionContainsScriptTag } from '@/lib/catalog/html-companion-uses-script';
import { readHtmlFragment } from '@/lib/catalog/read-html-fragment';

function categoryLabel(bundle: CatalogBundle, slug: string): string {
  return bundle.categories.find((c) => c.slug === slug)?.name ?? slug;
}

function roleLabel(bundle: CatalogBundle, slug: string): string {
  return bundle.roles.find((r) => r.slug === slug)?.name ?? slug;
}

/** ISO-style YYYY-MM-DD (matches typical metadata + Claude HTML). */
function formatCatalogDate(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

interface Props {
  item: ContentItemRecord;
  bundle: CatalogBundle;
  related: ContentItemRecord[];
  learningPathNav?: LearningPathNavContext | null;
}

export function ContentDetail({ item, bundle, related, learningPathNav }: Props) {
  const fileOk = catalogContentFileExists(item);
  /** Inline `dangerouslySetInnerHTML` does not run `<script>` — use iframe for interactive companions. */
  const embedHtmlCompanionInIframe =
    Boolean(item.html_file) &&
    item.status === 'published' &&
    item.format !== 'html' &&
    htmlCompanionContainsScriptTag(item.html_file!);

  const htmlFragment =
    item.html_file && item.status === 'published' && !embedHtmlCompanionInIframe
      ? readHtmlFragment(item.html_file)
      : null;
  const hasInlineHtml = Boolean(htmlFragment);

  const htmlCompanionPublicPath = item.html_file
    ? `/${item.html_file}`.replace(/\/+/g, '/')
    : null;

  const publicPath = `/${item.file}`.replace(/\/+/g, '/');
  const fileName = item.file.split('/').pop() ?? 'download';

  const isStandaloneHtml =
    item.status === 'published' && item.format === 'html' && !item.html_file;
  const showStandaloneIframe = isStandaloneHtml && fileOk;

  const canDownloadNonHtml =
    item.status === 'published' && fileOk && item.format !== 'html';

  const secondaryArtifactLabel =
    item.format === 'docx'
      ? 'Download DOCX'
      : item.format === 'pptx'
        ? 'Download PPTX'
        : item.format === 'png'
          ? 'Download PNG'
          : 'Download';

  const showInlinePlusArtifactDownload =
    (hasInlineHtml || embedHtmlCompanionInIframe) &&
    item.format !== 'html' &&
    item.status === 'published';

  const showPrimaryDownloadOnly =
    canDownloadNonHtml && !hasInlineHtml && !showStandaloneIframe;

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: categoryLabel(bundle, item.category), href: `/explore?category=${item.category}` },
          { label: item.title },
        ]}
      />

      <div className="content-detail">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">{item.title}</h1>
          <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mb-4">
            <span className="px-2 py-0.5 rounded bg-muted">{categoryLabel(bundle, item.category)}</span>
            <span>Phase {item.phase}</span>
            <span>Module {item.branch}</span>
            <span className="uppercase">{item.format}</span>
            {item.date_published && (
              <span>{formatCatalogDate(item.date_published)}</span>
            )}
            <span
              className={
                item.status === 'published'
                  ? 'text-success font-medium'
                  : 'text-amber-700 dark:text-amber-400 font-medium'
              }
            >
              {item.status === 'published' ? 'Published' : 'Coming soon'}
            </span>
          </div>
          {showInlinePlusArtifactDownload && (
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {fileOk ? (
                <DownloadButton
                  href={publicPath}
                  fileName={fileName}
                  label={secondaryArtifactLabel}
                  variant="primary"
                />
              ) : (
                <p className="text-sm text-muted-foreground">
                  {item.format === 'docx'
                    ? 'DOCX file is not yet available for download.'
                    : 'Artifact file is not yet available for download.'}
                </p>
              )}
            </div>
          )}
          <p className="text-foreground mb-6">{item.description}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {item.roles.map((r) => (
              <span key={r} className="px-2 py-0.5 text-xs bg-muted rounded">
                {roleLabel(bundle, r)}
              </span>
            ))}
          </div>
          {(item.tags ?? []).length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {(item.tags ?? []).map((t) => (
                <Link
                  key={t}
                  href={`/explore?q=${encodeURIComponent(t)}`}
                  className="px-2 py-0.5 text-xs rounded bg-accent text-accent-foreground hover:opacity-90"
                >
                  {t}
                </Link>
              ))}
            </div>
          )}
        </header>

        {/* 1) Optional inline HTML fragment + download for primary artifact (e.g. docx) */}
        {item.html_file && item.status === 'published' && !htmlFragment && (
          <p className="text-muted-foreground text-sm mb-6">
            Reading view file is missing or unreadable: <code className="text-xs">{item.html_file}</code>
          </p>
        )}

        {embedHtmlCompanionInIframe && htmlCompanionPublicPath && (
          <HtmlEmbed
            src={htmlCompanionPublicPath}
            title={`${item.title} — interactive view`}
            minHeightPx={item.iframe_min_height_px ?? 720}
          />
        )}

        {hasInlineHtml && (
          <div
            className={
              item.category === 'blog'
                ? 'catalog-html-fragment catalog-html-fragment--blog mb-8 [&_.prose]:max-w-none'
                : 'catalog-html-fragment mb-8 [&_.prose]:max-w-none'
            }
            dangerouslySetInnerHTML={{ __html: htmlFragment! }}
          />
        )}

        {/* 2) Standalone full HTML page — iframe + View Full Screen */}
        {isStandaloneHtml && !fileOk && (
          <p className="text-muted-foreground text-sm mb-6">
            HTML file is not yet on the server.
          </p>
        )}
        {showStandaloneIframe &&
          (item.thumbnail ? (
            <HtmlEmbedWithFallback
              src={publicPath}
              title={item.title}
              thumbnailSrc={repoPathToPublicUrl(item.thumbnail)}
              minHeightPx={item.iframe_min_height_px ?? 600}
            />
          ) : (
            <HtmlEmbed src={publicPath} title={item.title} minHeightPx={item.iframe_min_height_px ?? 600} />
          ))}

        {/* 3) Binary / non-HTML only — primary download */}
        {showPrimaryDownloadOnly && (
          <div className="mt-4 mb-8">
            <DownloadButton href={publicPath} fileName={fileName} />
          </div>
        )}

        {item.status === 'coming-soon' && (
          <p className="text-muted-foreground text-sm">This item is not yet available for download.</p>
        )}
        {item.status === 'published' &&
          !fileOk &&
          !hasInlineHtml &&
          !embedHtmlCompanionInIframe &&
          !isStandaloneHtml && (
            <p className="text-muted-foreground text-sm">File is not yet on the server.</p>
          )}
      </div>

      {learningPathNav && (
        <LearningPathNav
          pathName={learningPathNav.pathName}
          pathLabel={learningPathNav.pathLabel}
          currentIndex={learningPathNav.currentIndex}
          totalItems={learningPathNav.totalItems}
          prevSlug={learningPathNav.prevSlug}
          nextSlug={learningPathNav.nextSlug}
        />
      )}

      {related.length > 0 && (
        <section className="mt-section">
          <h2 className="text-xl font-semibold mb-4">Related</h2>
          <ul className="space-y-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/content/${r.slug}`} className="text-primary hover:underline">
                  {r.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
