'use client';

import { useId } from 'react';
import type { InfoMapDomainView } from '@/lib/info-map/build-info-map-view';
import { BranchSection } from '@/components/info-map/BranchSection';

interface Props {
  domain: InfoMapDomainView;
  isOpen: boolean;
  onToggle: () => void;
}

export function DomainAccordion({ domain, isOpen, onToggle }: Props) {
  const panelId = useId();

  return (
    <section className="mb-3 flex overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      <div className="w-1 shrink-0 self-stretch" style={{ backgroundColor: domain.color }} aria-hidden />
      <div className="min-w-0 flex-1">
      <button
        type="button"
        id={`${panelId}-trigger`}
        aria-expanded={isOpen}
        aria-controls={`${panelId}-panel`}
        onClick={onToggle}
        className="flex w-full min-h-[52px] items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-muted/40 sm:px-4"
      >
        <span
          className="hidden shrink-0 text-muted-foreground sm:inline"
          aria-hidden
        >
          {isOpen ? '▼' : '▶'}
        </span>
        <div className="min-w-0 flex-1">
          <span className="block text-base font-bold leading-tight">{domain.name}</span>
          <span className="mt-0.5 block text-xs text-muted-foreground sm:text-sm">
            {domain.published} / {domain.total}
          </span>
        </div>
        <span className="shrink-0 rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
          Phase {domain.phase}
        </span>
      </button>
      <div
        id={`${panelId}-panel`}
        role="region"
        aria-labelledby={`${panelId}-trigger`}
        className="grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none"
        style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
      >
        <div className="overflow-hidden min-h-0">
          <div className="space-y-6 border-t border-border px-3 py-4 sm:px-5">
            {domain.branches.map((b) => (
              <BranchSection key={b.number} branch={b} />
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
