import type { Metadata } from 'next';
import { Suspense } from 'react';
import { getAllContent, getContentMeta } from '@/lib/content';
import { getVocabularies } from '@/lib/vocabularies';
import { buildSearchData } from '@/lib/search';
import { BrowseClient } from './browse-client';

export const metadata: Metadata = {
  title: 'Browse All | SDD Knowledge Portal',
  description: 'Browse and search all content in the SDD Knowledge Portal.',
};

export default async function BrowsePage() {
  const allContent = await getAllContent();
  const meta = getContentMeta(allContent);
  const vocabularies = getVocabularies();
  const searchData = buildSearchData(
    allContent.map((item) => ({
      slug: item.slug,
      title: item.title,
      summary: item.summary,
      body: item.body,
      tags: item.tags,
    }))
  );

  return (
    <Suspense fallback={<div className="max-w-content mx-auto px-4 py-section">Loading...</div>}>
      <BrowseClient
        allItems={meta}
        vocabularies={vocabularies}
        searchDocuments={searchData}
      />
    </Suspense>
  );
}
