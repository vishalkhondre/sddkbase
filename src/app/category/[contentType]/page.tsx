import { getAllContent, getContentMeta } from '@/lib/content';
import { getVocabularies, getVocabularyLabel } from '@/lib/vocabularies';
import { CardGrid } from '@/components/CardGrid';
import { Breadcrumb } from '@/components/Breadcrumb';
import { EmptyState } from '@/components/EmptyState';

interface PageProps {
  params: Promise<{ contentType: string }>;
}

export async function generateStaticParams() {
  const vocabularies = getVocabularies();
  return vocabularies.contentTypes.map((ct) => ({
    contentType: ct.id,
  }));
}

export default async function CategoryPage({ params }: PageProps) {
  const { contentType } = await params;

  const allContent = await getAllContent();
  const filtered = allContent.filter(
    (item) => item.contentType === contentType
  );
  const meta = getContentMeta(filtered);
  const vocabularies = getVocabularies();
  const label = getVocabularyLabel(vocabularies.contentTypes, contentType);

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb
        items={[{ label: 'Home', href: '/' }, { label: label }]}
      />
      <h1 className="text-3xl font-bold text-foreground mb-2">{label}</h1>
      <p className="text-muted-foreground mb-8">
        {meta.length} {meta.length === 1 ? 'item' : 'items'}
      </p>

      {meta.length > 0 ? (
        <CardGrid items={meta} />
      ) : (
        <EmptyState
          title="No content yet"
          message={`No ${label.toLowerCase()} content has been published yet.`}
          actionLabel="Browse all content"
          actionHref="/browse"
        />
      )}
    </div>
  );
}
