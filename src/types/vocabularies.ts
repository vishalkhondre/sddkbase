export interface VocabularyEntry {
  id: string;
  label: string;
  description?: string;
}

export interface Vocabularies {
  tags: VocabularyEntry[];
  roles: VocabularyEntry[];
  tools: VocabularyEntry[];
  contentTypes: VocabularyEntry[];
  journeyStages: VocabularyEntry[];
}
