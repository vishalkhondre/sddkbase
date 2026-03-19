import Link from 'next/link';

interface CategoryCardProps {
  contentType: string;
  label: string;
  count: number;
}

const TYPE_ICONS: Record<string, string> = {
  'training-material': '📚',
  'knowledge-base': '📖',
  'sop': '📋',
  'cheat-sheet': '⚡',
  'constitution': '📜',
  'template': '📄',
  'tool-guide': '🔧',
  'playbook': '🎯',
  'blog': '✍️',
  'slides': '🖥️',
  'diagram-asset': '🖼️',
};

export function CategoryCard({ contentType, label, count }: CategoryCardProps) {
  return (
    <Link
      href={`/category/${contentType}`}
      className="block bg-white rounded-card border border-slate-200 p-card hover:border-primary hover:shadow-md transition-all duration-200 text-center"
    >
      <div className="text-3xl mb-2">{TYPE_ICONS[contentType] || '📁'}</div>
      <h3 className="text-sm font-semibold text-slate-900 mb-1">{label}</h3>
      <p className="text-xs text-muted">
        {count} {count === 1 ? 'item' : 'items'}
      </p>
    </Link>
  );
}
