import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";
import { CodeBlock } from "@/components/CodeBlock";
import designSystemMarkdown from "../../design_system.md?raw";

const markdownComponents: Components = {
  pre: ({ children }) => <>{children}</>,
  code({ className, children, ...props }) {
    const isBlock = Boolean(className?.includes("language-"));
    if (isBlock) {
      const match = /language-(\w+)/.exec(className ?? "");
      const language = match?.[1] ?? "text";
      const code = String(children).replace(/\n$/, "");
      return <CodeBlock code={code} language={language} className="not-prose" />;
    }
    return (
      <code
        className={cn(
          "rounded bg-muted px-1.5 py-0.5 text-sm font-mono text-foreground [overflow-wrap:anywhere]",
          className,
        )}
        {...props}
      >
        {children}
      </code>
    );
  },
};

export default function DesignSystemMarkdownPage() {
  return (
    <div className="animate-fade-in px-4 py-8 md:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 border-b border-border pb-6">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Resources</p>
          <h1 className="rrds-page-title mt-2 text-foreground">Design system specification</h1>
          <p className="rrds-page-subtitle mb-0">
            Full <code className="rrds-code text-xs">design_system.md</code> — single source of truth for tokens,
            components, and agentic IDE guidance. Rendered from the repo file at project root.
          </p>
        </header>

        <article
          className={cn(
            "prose prose-neutral max-w-none dark:prose-invert",
            "prose-headings:scroll-mt-24 prose-headings:font-semibold prose-headings:text-foreground",
            "prose-p:text-foreground/90 prose-li:text-foreground/90 prose-th:text-foreground prose-td:text-foreground/90",
            "prose-a:text-secondary prose-a:no-underline hover:prose-a:underline",
            "prose-blockquote:border-secondary/50 prose-blockquote:text-muted-foreground",
            "prose-hr:border-border",
            "prose-table:text-sm",
          )}
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {designSystemMarkdown}
          </ReactMarkdown>
        </article>
      </div>
    </div>
  );
}
