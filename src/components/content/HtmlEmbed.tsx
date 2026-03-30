'use client';

import { AutoHeightIframe } from '@/components/content/AutoHeightIframe';

interface Props {
  src: string;
  title: string;
  /** Minimum iframe height (px). Defaults to 600. */
  minHeightPx?: number;
}

/** Full standalone HTML page (`format: html`, no `html_file`) — embed in iframe with new-tab full screen. */
export function HtmlEmbed({ src, title, minHeightPx = 600 }: Props) {
  return (
    <div className="space-y-3 mb-8">
      <AutoHeightIframe
        title={title}
        src={src}
        minHeightPx={minHeightPx}
        className="w-full min-h-[600px] border-0 bg-background"
        sandbox="allow-scripts allow-same-origin allow-top-navigation-by-user-activation"
      />
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center rounded-md border border-input bg-background px-4 text-sm font-medium text-foreground hover:bg-muted transition-colors"
      >
        View Full Screen
      </a>
    </div>
  );
}
