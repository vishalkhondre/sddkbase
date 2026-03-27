'use client';

import { useCallback, useMemo, useState } from 'react';
import type { InfoMapPageModel } from '@/lib/info-map/build-info-map-view';
import { InfoMapLegend } from '@/components/info-map/InfoMapLegend';
import { DomainAccordion } from '@/components/info-map/DomainAccordion';

interface Props {
  model: InfoMapPageModel;
}

export function InfoMapView({ model }: Props) {
  const initialOpen = useMemo(() => {
    const m: Record<string, boolean> = {};
    for (const d of model.domains) {
      m[d.slug] = false;
    }
    if (model.defaultExpandedDomainSlug && m[model.defaultExpandedDomainSlug] !== undefined) {
      m[model.defaultExpandedDomainSlug] = true;
    }
    return m;
  }, [model.domains, model.defaultExpandedDomainSlug]);

  const [open, setOpen] = useState(initialOpen);

  const toggle = useCallback((slug: string) => {
    setOpen((prev) => ({ ...prev, [slug]: !prev[slug] }));
  }, []);

  return (
    <>
      <InfoMapLegend stats={model.stats} />
      <div className="space-y-1">
        {model.domains.map((d) => (
          <DomainAccordion
            key={d.slug}
            domain={d}
            isOpen={Boolean(open[d.slug])}
            onToggle={() => toggle(d.slug)}
          />
        ))}
      </div>
    </>
  );
}
