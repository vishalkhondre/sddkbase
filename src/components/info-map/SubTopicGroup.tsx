import type { InfoMapGroupView } from '@/lib/info-map/build-info-map-view';
import { InfoMapItem } from '@/components/info-map/InfoMapItem';

interface Props {
  group: InfoMapGroupView;
}

export function SubTopicGroup({ group }: Props) {
  return (
    <div className="mt-3 border-l-2 border-border/80 pl-3 sm:pl-4">
      <h4 className="text-sm font-semibold text-muted-foreground sm:text-base">{group.name}</h4>
      <ul className="mt-1 list-none space-y-0.5 p-0">
        {group.items.map((item) => (
          <InfoMapItem key={item.slug} item={item} />
        ))}
      </ul>
    </div>
  );
}
