export interface ContentTypeConfig {
  id: string;
  label: string;
  iconName: string;
  accentColor: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
}

export const CONTENT_TYPE_CONFIGS: ContentTypeConfig[] = [
  {
    id: 'training-material',
    label: 'Training Material',
    iconName: 'GraduationCapIcon',
    accentColor: 'indigo',
    bgColor: 'bg-indigo-50',
    textColor: 'text-indigo-700',
    borderColor: 'border-indigo-200',
  },
  {
    id: 'knowledge-base',
    label: 'Knowledge Base',
    iconName: 'LibraryIcon',
    accentColor: 'purple',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-700',
    borderColor: 'border-purple-200',
  },
  {
    id: 'sop',
    label: 'SOP',
    iconName: 'ClipboardIcon',
    accentColor: 'green',
    bgColor: 'bg-green-50',
    textColor: 'text-green-700',
    borderColor: 'border-green-200',
  },
  {
    id: 'cheat-sheet',
    label: 'Cheat Sheet',
    iconName: 'ZapIcon',
    accentColor: 'amber',
    bgColor: 'bg-amber-50',
    textColor: 'text-amber-700',
    borderColor: 'border-amber-200',
  },
  {
    id: 'constitution',
    label: 'Constitution',
    iconName: 'ScaleIcon',
    accentColor: 'slate',
    bgColor: 'bg-slate-50',
    textColor: 'text-slate-700',
    borderColor: 'border-slate-200',
  },
  {
    id: 'template',
    label: 'Template',
    iconName: 'FileIcon',
    accentColor: 'cyan',
    bgColor: 'bg-cyan-50',
    textColor: 'text-cyan-700',
    borderColor: 'border-cyan-200',
  },
  {
    id: 'tool-guide',
    label: 'Tool Guide',
    iconName: 'WrenchIcon',
    accentColor: 'orange',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-700',
    borderColor: 'border-orange-200',
  },
  {
    id: 'playbook',
    label: 'Playbook',
    iconName: 'PlayIcon',
    accentColor: 'rose',
    bgColor: 'bg-rose-50',
    textColor: 'text-rose-700',
    borderColor: 'border-rose-200',
  },
  {
    id: 'blog',
    label: 'Blog',
    iconName: 'PenIcon',
    accentColor: 'sky',
    bgColor: 'bg-sky-50',
    textColor: 'text-sky-700',
    borderColor: 'border-sky-200',
  },
  {
    id: 'slides',
    label: 'Slides',
    iconName: 'PresentationIcon',
    accentColor: 'violet',
    bgColor: 'bg-violet-50',
    textColor: 'text-violet-700',
    borderColor: 'border-violet-200',
  },
  {
    id: 'diagram-asset',
    label: 'Diagram / Asset',
    iconName: 'ImageIcon',
    accentColor: 'emerald',
    bgColor: 'bg-emerald-50',
    textColor: 'text-emerald-700',
    borderColor: 'border-emerald-200',
  },
];

const defaultConfig: ContentTypeConfig = {
  id: 'unknown',
  label: 'Content',
  iconName: 'FileIcon',
  accentColor: 'slate',
  bgColor: 'bg-slate-50',
  textColor: 'text-slate-700',
  borderColor: 'border-slate-200',
};

export function getContentTypeConfig(contentType: string): ContentTypeConfig {
  return (
    CONTENT_TYPE_CONFIGS.find((config) => config.id === contentType) ??
    defaultConfig
  );
}
