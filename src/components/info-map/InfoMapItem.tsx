import Link from 'next/link';
import type { InfoMapLeafView } from '@/lib/info-map/build-info-map-view';

interface Props {
  item: InfoMapLeafView;
}

export function InfoMapItem({ item }: Props) {
  const isPublished = item.status === 'published';

  return (
    <li className="flex flex-wrap items-center gap-2 py-1.5 pl-1 text-sm sm:text-base">
      <span
        className={
          isPublished
            ? 'inline-block size-2.5 shrink-0 rounded-full bg-green-600 dark:bg-green-500'
            : 'inline-block size-2.5 shrink-0 rounded-full border-2 border-muted-foreground/70 bg-transparent'
        }
        aria-hidden
      />
      {isPublished ? (
        <Link
          href={`/content/${item.slug}`}
          className="min-h-[44px] inline-flex items-center font-medium text-primary hover:underline"
        >
          {item.title}
        </Link>
      ) : (
        <span className="min-h-[44px] inline-flex items-center text-muted-foreground">{item.title}</span>
      )}
      <span className="rounded-full border border-border bg-muted/50 px-2 py-0.5 text-xs text-muted-foreground">
        {item.categoryLabel}
      </span>
    </li>
  );
}
