import type { InfoMapStats } from '@/lib/info-map/build-info-map-view';

interface Props {
  stats: InfoMapStats;
}

export function InfoMapLegend({ stats }: Props) {
  return (
    <div className="mb-8 space-y-6">
      <div>
        <h2 className="mb-3 text-sm font-semibold text-foreground">Legend</h2>
        <ul className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-6">
          <li className="flex items-center gap-2">
            <span
              className="inline-block size-2.5 shrink-0 rounded-full bg-green-600 dark:bg-green-500"
              aria-hidden
            />
            <span>Published</span>
          </li>
          <li className="flex items-center gap-2">
            <span
              className="inline-block size-2.5 shrink-0 rounded-full border-2 border-muted-foreground/70 bg-transparent"
              aria-hidden
            />
            <span>To do</span>
          </li>
        </ul>
      </div>
      <div>
        <h2 className="mb-3 text-sm font-semibold text-foreground">Summary</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Published</p>
            <p className="mt-1 text-2xl font-semibold text-foreground">{stats.published}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Remaining</p>
            <p className="mt-1 text-2xl font-semibold text-foreground">{stats.remaining}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Total</p>
            <p className="mt-1 text-2xl font-semibold text-foreground">{stats.total}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
