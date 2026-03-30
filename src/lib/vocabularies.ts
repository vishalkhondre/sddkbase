import fs from 'fs';
import path from 'path';
import type { VocabularyEntry, Vocabularies } from '@/types/vocabularies';

const CONFIG_DIR = path.join(process.cwd(), 'config');

function readJsonFile<T>(filename: string): T | null {
  const fp = path.join(CONFIG_DIR, filename);
  if (!fs.existsSync(fp)) return null;
  return JSON.parse(fs.readFileSync(fp, 'utf-8')) as T;
}

export function getVocabularies(): Vocabularies {
  const roleRows =
    readJsonFile<Array<{ slug: string; name: string; hidden?: boolean }>>('roles.json') ?? [];
  const roles: VocabularyEntry[] = roleRows
    .filter((r) => !r.hidden)
    .map((r) => ({ id: r.slug, label: r.name }));

  const tagRows = readJsonFile<Array<{ id: string; label?: string }>>('tags.json') ?? [];
  const tags: VocabularyEntry[] = tagRows.map((t) => ({
    id: t.id,
    label: t.label ?? t.id,
  }));

  const tools = readJsonFile<VocabularyEntry[]>('tools.json') ?? [];

  const categoryRows =
    readJsonFile<Array<{ slug: string; name: string; order: number }>>('categories.json') ?? [];
  const sortedCats = [...categoryRows].sort((a, b) => a.order - b.order);
  const contentTypes: VocabularyEntry[] = sortedCats.map((c) => ({
    id: c.slug,
    label: c.name,
  }));
  contentTypes.push({ id: 'diagram-asset', label: 'Diagram / Asset' });

  return {
    tags,
    roles,
    tools,
    contentTypes,
    journeyStages: [
      { id: 'getting-started', label: 'Getting Started' },
      { id: 'standards', label: 'Standards' },
      { id: 'design', label: 'Design' },
      { id: 'specification', label: 'Specification' },
      { id: 'planning', label: 'Planning' },
      { id: 'development', label: 'Development' },
      { id: 'testing', label: 'Testing' },
      { id: 'release', label: 'Release' },
      { id: 'support', label: 'Support' },
    ],
  };
}

export function getVocabularyLabel(entries: VocabularyEntry[], id: string): string {
  const entry = entries.find((e) => e.id === id);
  return entry?.label || id;
}
