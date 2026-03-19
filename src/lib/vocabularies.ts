import fs from 'fs';
import path from 'path';
import type { VocabularyEntry, Vocabularies } from '@/types/vocabularies';

const METADATA_DIR = path.join(process.cwd(), 'metadata');

function loadVocabulary(filename: string): VocabularyEntry[] {
  const filePath = path.join(METADATA_DIR, filename);
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw) as VocabularyEntry[];
}

export function getVocabularies(): Vocabularies {
  return {
    tags: loadVocabulary('tags.json'),
    roles: loadVocabulary('roles.json'),
    tools: loadVocabulary('tools.json'),
    contentTypes: [
      { id: 'training-material', label: 'Training Material' },
      { id: 'knowledge-base', label: 'Knowledge Base' },
      { id: 'sop', label: 'SOP' },
      { id: 'cheat-sheet', label: 'Cheat Sheet' },
      { id: 'constitution', label: 'Constitution' },
      { id: 'template', label: 'Template' },
      { id: 'tool-guide', label: 'Tool Guide' },
      { id: 'playbook', label: 'Playbook' },
      { id: 'blog', label: 'Blog' },
      { id: 'slides', label: 'Slides' },
      { id: 'diagram-asset', label: 'Diagram / Asset' },
    ],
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

export function getVocabularyLabel(
  entries: VocabularyEntry[],
  id: string
): string {
  const entry = entries.find((e) => e.id === id);
  return entry?.label || id;
}
