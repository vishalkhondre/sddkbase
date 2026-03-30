import { getAllContent, getContentMeta } from '@/lib/content';
import { getVocabularies, getVocabularyLabel } from '@/lib/vocabularies';
import { CardGrid } from '@/components/CardGrid';
import { Breadcrumb } from '@/components/Breadcrumb';
import { EmptyState } from '@/components/EmptyState';

interface PageProps {
  params: Promise<{ roleId: string }>;
}

export async function generateStaticParams() {
  const vocabularies = getVocabularies();
  return vocabularies.roles.map((role) => ({
    roleId: role.id,
  }));
}

export default async function RolePage({ params }: PageProps) {
  const { roleId } = await params;
  const allContent = await getAllContent();
  const vocabularies = getVocabularies();
  const roleLabel = getVocabularyLabel(vocabularies.roles, roleId);

  const roleContent = allContent.filter((item) => item.roles.includes(roleId));

  // Group by content type
  const grouped = new Map<string, typeof roleContent>();
  for (const item of roleContent) {
    const existing = grouped.get(item.contentType) || [];
    existing.push(item);
    grouped.set(item.contentType, existing);
  }

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: roleLabel },
        ]}
      />
      <h1 className="text-3xl font-bold text-foreground mb-2">
        Content for {roleLabel}
      </h1>
      <p className="text-muted-foreground mb-8">
        {roleContent.length}{' '}
        {roleContent.length === 1 ? 'item' : 'items'} curated for this role
      </p>

      {roleContent.length === 0 ? (
        <EmptyState
          title="No content available yet"
          message={`No content has been tagged for the ${roleLabel} role yet.`}
          actionLabel="Browse all content"
          actionHref="/browse"
        />
      ) : (
        <div className="space-y-section">
          {vocabularies.contentTypes.map((ct) => {
            const items = grouped.get(ct.id);
            if (!items || items.length === 0) return null;
            return (
              <section key={ct.id}>
                <h2 className="text-xl font-semibold text-foreground mb-4">
                  {ct.label}
                </h2>
                <CardGrid items={getContentMeta(items)} />
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
