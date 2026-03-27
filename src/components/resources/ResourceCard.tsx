import type { ExternalResourceConfig } from '@/lib/schemas/config';

function hueFromSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) {
    h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  }
  return h % 360;
}

interface Props {
  resource: ExternalResourceConfig;
  basePath?: string;
}

export function ResourceCard({ resource, basePath = '' }: Props) {
  const initial = resource.title.trim().charAt(0).toUpperCase() || '?';
  const hue = hueFromSlug(resource.slug);
  const iconSrc =
    resource.icon != null && resource.icon !== ''
      ? /^https?:\/\//i.test(resource.icon)
        ? resource.icon
        : `${basePath}/${resource.icon}`.replace(/\/+/g, '/')
      : null;

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block h-full rounded-card border border-border bg-card p-5 text-card-foreground shadow-sm transition-colors hover:border-primary"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="shrink-0">
          {iconSrc ? (
            <img
              src={iconSrc}
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 rounded object-contain"
            />
          ) : (
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold text-white"
              style={{ backgroundColor: `hsl(${hue} 42% 42%)` }}
              aria-hidden
            >
              {initial}
            </span>
          )}
        </div>
        <span className="text-muted-foreground transition-colors group-hover:text-primary" aria-hidden>
          ↗
        </span>
      </div>
      <h2 className="text-lg font-semibold text-foreground">{resource.title}</h2>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{resource.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {resource.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  );
}
