'use client';

import { AutoHeightIframe } from '@/components/content/AutoHeightIframe';
import { useCallback, useState } from 'react';

interface Props {
  src: string;
  title: string;
  thumbnailSrc: string;
  minHeightPx?: number;
}

/** Standalone HTML in iframe; if the iframe errors, show PNG thumbnail instead. */
export function HtmlEmbedWithFallback({ src, title, thumbnailSrc, minHeightPx = 600 }: Props) {
  const [useFallback, setUseFallback] = useState(false);

  const onError = useCallback(() => {
    setUseFallback(true);
  }, []);

  return (
    <div className="space-y-3 mb-8">
      {!useFallback ? (
        <AutoHeightIframe
          title={title}
          src={src}
          minHeightPx={minHeightPx}
          className="w-full min-h-[600px] border-0 bg-background"
          sandbox="allow-scripts allow-same-origin allow-top-navigation-by-user-activation"
          onError={onError}
        />
      ) : (
        <div className="overflow-hidden rounded-lg border border-border bg-muted/30">
          <img
            src={thumbnailSrc}
            alt={`${title} — static preview`}
            className="mx-auto max-h-[min(70vh,720px)] w-full bg-background object-contain"
          />
          <p className="p-3 text-center text-sm text-muted-foreground">
            Interactive view did not load. Showing static map. Use View Full Screen to open the HTML directly.
          </p>
        </div>
      )}
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center rounded-md border border-input bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted"
      >
        View Full Screen
      </a>
    </div>
  );
}
