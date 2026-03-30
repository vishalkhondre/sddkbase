import { loadCatalogConfig } from '@/lib/catalog/load-config';
import { loadAllContentItems } from '@/lib/catalog/load-metadata';
import { computeCounts } from '@/lib/catalog/computed-counts';
import { HeroSection } from '@/components/home/HeroSection';
import { FeaturedContent } from '@/components/home/FeaturedContent';
import { DomainExplorer } from '@/components/home/DomainExplorer';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { RoleCards } from '@/components/home/RoleCards';

export default async function HomePage() {
  const bundle = loadCatalogConfig();
  const items = loadAllContentItems(bundle);
  const counts = computeCounts(items, bundle);

  const featuredPool = items.filter((i) => i.status === 'published' && i.featured);
  const order = bundle.featured.slugs;
  const featuredItems =
    order.length > 0
      ? order
          .map((slug) => featuredPool.find((i) => i.slug === slug))
          .filter((i): i is NonNullable<typeof i> => i != null)
          .slice(0, 3)
      : featuredPool
          .sort((a, b) => (b.date_published ?? '').localeCompare(a.date_published ?? ''))
          .slice(0, 3);

  const rrds =
    process.env.NEXT_PUBLIC_RRDS_URL?.trim() || 'http://10.254.14.53.ip.int:8080/';

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <HeroSection site={bundle.site} counts={counts} />

      <FeaturedContent items={featuredItems} />
      <DomainExplorer domains={bundle.domains} counts={counts} />
      <CategoryGrid
        categories={bundle.categories}
        counts={counts}
        rrdsUrl={rrds}
        showDesignSystemCard={bundle.site.show_design_system_card !== false}
      />
      <RoleCards roles={bundle.roles} counts={counts} />
    </div>
  );
}
