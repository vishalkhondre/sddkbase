'use client';

import { useTheme } from 'next-themes';
import { useEffect, useRef } from 'react';

const PROSE =
  'prose prose-neutral dark:prose-invert max-w-none prose-headings:font-semibold prose-headings:text-foreground prose-p:text-foreground prose-li:text-foreground prose-a:text-primary prose-img:rounded-lg prose-pre:bg-muted prose-pre:text-foreground';

interface Props {
  html: string;
}

/**
 * Renders sanitized Markdown HTML and converts ```mermaid fences to diagrams client-side.
 */
export function MarkdownWithMermaid({ html }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const themeKey = resolvedTheme === 'dark' ? 'dark' : 'light';

  useEffect(() => {
    const root = ref.current;
    if (!root || !html) return;

    let cancelled = false;

    void (async () => {
      const mermaid = (await import('mermaid')).default;
      if (cancelled) return;

      const isDark = themeKey === 'dark';
      mermaid.initialize({
        startOnLoad: false,
        theme: isDark ? 'dark' : 'default',
        securityLevel: 'strict',
        fontFamily: 'inherit',
      });

      const blocks = root.querySelectorAll('pre code.language-mermaid');
      const holders: HTMLElement[] = [];
      blocks.forEach((codeEl) => {
        const pre = codeEl.parentElement;
        if (!pre) return;
        const source = (codeEl.textContent ?? '').trim();
        if (!source) return;
        const holder = document.createElement('div');
        holder.className = 'mermaid my-6 flex justify-center overflow-x-auto';
        holder.textContent = source;
        pre.replaceWith(holder);
        holders.push(holder);
      });

      if (holders.length === 0 || cancelled) return;

      try {
        await mermaid.run({ nodes: holders });
      } catch (e) {
        console.error('[mermaid]', e);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [html, themeKey]);

  return (
    <div
      ref={ref}
      key={themeKey}
      className={PROSE}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
