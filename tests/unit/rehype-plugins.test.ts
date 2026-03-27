import { describe, it, expect } from 'vitest';
import { rehypeTableWrap } from '@/lib/rehype-table-wrap';
import { unified } from 'unified';
import rehypeParse from 'rehype-parse';
import rehypeStringify from 'rehype-stringify';

async function processHtml(html: string): Promise<string> {
  const result = await unified()
    .use(rehypeParse, { fragment: true })
    .use(rehypeTableWrap)
    .use(rehypeStringify)
    .process(html);
  return result.toString();
}

describe('rehypeTableWrap', () => {
  it('wraps table elements in overflow container', async () => {
    const input = '<table><tr><td>Cell</td></tr></table>';
    const output = await processHtml(input);
    expect(output).toContain('class="table-overflow');
    expect(output).toContain('overflow-x-auto');
    expect(output).toContain('<table>');
  });

  it('does not wrap non-table elements', async () => {
    const input = '<p>Hello</p>';
    const output = await processHtml(input);
    expect(output).toBe('<p>Hello</p>');
    expect(output).not.toContain('table-overflow');
  });

  it('wraps multiple tables independently', async () => {
    const input = '<table><tr><td>A</td></tr></table><p>text</p><table><tr><td>B</td></tr></table>';
    const output = await processHtml(input);
    const matches = output.match(/table-overflow/g);
    expect(matches).toHaveLength(2);
  });
});
