import { Breadcrumb } from '@/components/Breadcrumb';
import { InfoMapView } from '@/components/info-map/InfoMapView';
import { loadAllContentItems } from '@/lib/catalog/load-metadata';
import { loadCatalogConfig } from '@/lib/catalog/load-config';
import { buildInfoMapPageModel } from '@/lib/info-map/build-info-map-view';
import { loadInfoMapConfig } from '@/lib/info-map/load-info-map';

export default function InfoMapPage() {
  const bundle = loadCatalogConfig();
  const catalog = loadAllContentItems(bundle);
  const infoMap = loadInfoMapConfig();
  const model = buildInfoMapPageModel(infoMap, bundle, catalog);

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Info Map' },
        ]}
      />
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Info Map</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          Full content hierarchy: domains, branches, and planned items. Green dots are published and link to detail
          pages; outline dots are not yet published. Status comes from catalog registrations under{' '}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">content/metadata/</code>.
        </p>
      </header>
      <InfoMapView model={model} />
    </div>
  );
}
