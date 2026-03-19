interface MarkdownRendererProps {
  html: string;
}

export function MarkdownRenderer({ html }: MarkdownRendererProps) {
  return (
    <div
      className="prose prose-slate max-w-none prose-headings:font-semibold prose-a:text-primary prose-img:rounded-lg prose-pre:bg-slate-50"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
