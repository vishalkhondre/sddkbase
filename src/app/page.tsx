import { getAllContent, getContentMeta, getHomeIntro } from '@/lib/content';
import { getVocabularies } from '@/lib/vocabularies';
import { CategoryCard } from '@/components/CategoryCard';
import { RoleCard } from '@/components/RoleCard';
import { CardGrid } from '@/components/CardGrid';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { EmptyState } from '@/components/EmptyState';

export default async function HomePage() {
  const allContent = await getAllContent();
  const meta = getContentMeta(allContent);
  const introHtml = await getHomeIntro();
  const vocabularies = getVocabularies();

  const featuredItems = meta.filter((item) => item.featured);
  const contentTypeCounts = new Map<string, number>();
  for (const item of meta) {
    const count = contentTypeCounts.get(item.contentType) || 0;
    contentTypeCounts.set(item.contentType, count + 1);
  }

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      {/* SDD Introduction */}
      {introHtml && (
        <section className="mb-section">
          <MarkdownRenderer html={introHtml} />
        </section>
      )}

      {/* Featured Content */}
      {featuredItems.length > 0 && (
        <section className="mb-section">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Featured</h2>
          <CardGrid items={featuredItems} />
        </section>
      )}

      {meta.length === 0 && (
        <EmptyState
          title="No content published yet"
          message="Content will appear here once items are added to the repository."
        />
      )}

      {/* Content Categories */}
      {contentTypeCounts.size > 0 && (
        <section className="mb-section">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {vocabularies.contentTypes.map((ct) => (
              <CategoryCard
                key={ct.id}
                contentType={ct.id}
                label={ct.label}
                count={contentTypeCounts.get(ct.id) || 0}
              />
            ))}
          </div>
        </section>
      )}

      {/* Role-Based Entry Points */}
      <section className="mb-section">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">
          Find Content for Your Role
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {vocabularies.roles.map((role) => (
            <RoleCard key={role.id} roleId={role.id} label={role.label} />
          ))}
        </div>
      </section>
    </div>
  );
}
