interface SlideEmbedProps {
  slideUrl: string;
  title: string;
}

export function SlideEmbed({ slideUrl, title }: SlideEmbedProps) {
  if (!slideUrl) {
    return (
      <div className="my-8 rounded-lg border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
        <p className="text-lg font-medium mb-2">Presentation Unavailable</p>
        <p className="text-sm">The slide deck for this content could not be found.</p>
      </div>
    );
  }

  return (
    <div className="my-8 space-y-4">
      <div className="rounded-lg border border-slate-200 overflow-hidden shadow-sm">
        <iframe
          src={slideUrl}
          title={title}
          loading="lazy"
          className="w-full aspect-video"
          allow="fullscreen"
        />
      </div>
      <div className="flex justify-center">
        <a
          href={slideUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-blue-800 transition-colors shadow-sm"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
          Open Presentation
        </a>
      </div>
    </div>
  );
}
