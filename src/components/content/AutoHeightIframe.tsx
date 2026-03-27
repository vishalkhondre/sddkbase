'use client';

import {
  useCallback,
  useEffect,
  useRef,
  type ReactEventHandler,
  type SyntheticEvent,
} from 'react';

export interface AutoHeightIframeProps {
  src: string;
  title: string;
  className?: string;
  sandbox?: string;
  onError?: ReactEventHandler<HTMLIFrameElement>;
}

function measureEmbeddedDocHeight(iframe: HTMLIFrameElement): number {
  const doc = iframe.contentDocument;
  if (!doc?.documentElement) return 0;
  const root = doc.documentElement;
  const body = doc.body;
  const fromRoot = root.scrollHeight;
  const fromBody = body ? body.scrollHeight : 0;
  return Math.max(fromRoot, fromBody);
}

function applyIframeHeight(iframe: HTMLIFrameElement) {
  const h = measureEmbeddedDocHeight(iframe);
  if (h > 0) iframe.style.height = `${h}px`;
}

/**
 * Same-origin iframe sized to embedded document height so inner content does not scroll.
 * Requires sandbox (or origin) that allows reading iframe.contentDocument.
 */
export function AutoHeightIframe({ src, title, className, sandbox, onError }: AutoHeightIframeProps) {
  const observerRef = useRef<ResizeObserver | null>(null);

  const teardownObserver = useCallback(() => {
    observerRef.current?.disconnect();
    observerRef.current = null;
  }, []);

  const setupObserver = useCallback(
    (iframe: HTMLIFrameElement) => {
      teardownObserver();
      const doc = iframe.contentDocument;
      if (!doc?.documentElement) return;

      const ro = new ResizeObserver(() => {
        applyIframeHeight(iframe);
      });
      if (doc.body) ro.observe(doc.body);
      ro.observe(doc.documentElement);
      observerRef.current = ro;
    },
    [teardownObserver],
  );

  const onLoad = useCallback(
    (e: SyntheticEvent<HTMLIFrameElement>) => {
      const iframe = e.currentTarget;
      try {
        applyIframeHeight(iframe);
        setupObserver(iframe);
        requestAnimationFrame(() => applyIframeHeight(iframe));
      } catch {
        // Cross-origin or blocked document — keep min-height from className.
      }
    },
    [setupObserver],
  );

  useEffect(() => {
    return () => teardownObserver();
  }, [src, teardownObserver]);

  return (
    <iframe
      title={title}
      src={src}
      className={className}
      sandbox={sandbox}
      onLoad={onLoad}
      onError={onError}
    />
  );
}
