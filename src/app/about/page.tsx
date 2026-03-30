import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { MarkdownWithMermaid } from '@/components/MarkdownWithMermaid';
import { markdownToSafeHtml } from '@/lib/markdown-to-html';

const RATIONALE_DOC = path.join(
  process.cwd(),
  'docs',
  'portal-rationale-and-thought-process.md'
);

export const metadata: Metadata = {
  title: 'About this portal',
  description:
    'Rationale, thought process, and long-term value of the Engineering Excellence Portal for management and engineering teams.',
};

export default async function AboutPage() {
  const markdown = fs.readFileSync(RATIONALE_DOC, 'utf-8');
  const html = await markdownToSafeHtml(markdown);

  return (
    <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 py-section">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
      <div className="mt-6">
        <MarkdownWithMermaid html={html} />
      </div>
    </div>
  );
}
