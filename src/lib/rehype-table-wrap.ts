import type { Root, Element, ElementContent } from 'hast';
import { visit } from 'unist-util-visit';

export function rehypeTableWrap() {
  return (tree: Root) => {
    visit(tree, 'element', (node: Element, index, parent) => {
      if (
        node.tagName === 'table' &&
        parent &&
        'children' in parent &&
        typeof index === 'number'
      ) {
        const wrapper: Element = {
          type: 'element',
          tagName: 'div',
          properties: {
            className: ['table-overflow', 'overflow-x-auto', 'my-6', 'rounded-lg', 'border', 'border-slate-200'],
          },
          children: [node as ElementContent],
        };
        (parent.children as ElementContent[])[index] = wrapper;
      }
    });
  };
}
