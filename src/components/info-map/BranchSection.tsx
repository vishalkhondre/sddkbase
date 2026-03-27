import type { InfoMapBranchView } from '@/lib/info-map/build-info-map-view';
import { SubTopicGroup } from '@/components/info-map/SubTopicGroup';
import { InfoMapItem } from '@/components/info-map/InfoMapItem';

interface Props {
  branch: InfoMapBranchView;
}

export function BranchSection({ branch }: Props) {
  return (
    <div className="relative border-l-2 border-border pl-3 sm:pl-5">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-base font-semibold text-foreground">
          Branch {branch.number}: {branch.name}
        </h3>
        <span className="text-xs text-muted-foreground sm:text-sm">
          {branch.published} / {branch.total}
        </span>
      </div>
      {branch.groups.map((g) => (
        <SubTopicGroup key={g.name} group={g} />
      ))}
      {branch.looseItems.length > 0 && (
        <ul className="mt-3 list-none space-y-0.5 border-l-2 border-dashed border-border/60 p-0 pl-3 sm:pl-4">
          {branch.looseItems.map((item) => (
            <InfoMapItem key={item.slug} item={item} />
          ))}
        </ul>
      )}
    </div>
  );
}
