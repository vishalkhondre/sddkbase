import FlexSearch from 'flexsearch';

export interface SearchDocument {
  slug: string;
  title: string;
  summary: string;
  body: string;
  tags: string;
}

export function createSearchIndex(
  documents: SearchDocument[]
): FlexSearch.Index {
  const index = new FlexSearch.Index({
    tokenize: 'forward',
    resolution: 9,
  });

  for (let i = 0; i < documents.length; i++) {
    const doc = documents[i];
    const searchText = [doc.title, doc.summary, doc.body, doc.tags].join(' ');
    index.add(i, searchText);
  }

  return index;
}

export function searchContent(
  query: string,
  documents: SearchDocument[],
  index: FlexSearch.Index
): string[] {
  if (!query.trim()) return documents.map((d) => d.slug);

  const resultIndices = index.search(query, { limit: 500 }) as number[];
  return resultIndices.map((i) => documents[i].slug);
}

export function buildSearchData(
  items: { slug: string; title: string; summary: string; body: string; tags: string[] }[]
): SearchDocument[] {
  return items.map((item) => ({
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    body: item.body.replace(/<[^>]*>/g, ' '),
    tags: item.tags.join(' '),
  }));
}
