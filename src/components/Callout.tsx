import { InfoIcon, LightbulbIcon, AlertCircleIcon, WarningIcon, OctagonIcon } from '@/components/icons';

type CalloutType = 'note' | 'tip' | 'important' | 'warning' | 'caution';

interface CalloutProps {
  type: CalloutType;
  children: React.ReactNode;
}

const calloutStyles: Record<CalloutType, { bg: string; border: string; text: string; icon: React.ComponentType<{ className?: string }> }> = {
  note: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-900', icon: InfoIcon },
  tip: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-900', icon: LightbulbIcon },
  important: { bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-900', icon: AlertCircleIcon },
  warning: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-900', icon: WarningIcon },
  caution: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-900', icon: OctagonIcon },
};

const calloutLabels: Record<CalloutType, string> = {
  note: 'Note',
  tip: 'Tip',
  important: 'Important',
  warning: 'Warning',
  caution: 'Caution',
};

export function Callout({ type, children }: CalloutProps) {
  const style = calloutStyles[type] || calloutStyles.note;
  const Icon = style.icon;
  const label = calloutLabels[type] || 'Note';

  return (
    <div className={`rounded-lg border p-4 my-6 ${style.bg} ${style.border} ${style.text}`}>
      <div className="flex items-center gap-2 font-semibold mb-2">
        <Icon className="w-5 h-5" />
        <span>{label}</span>
      </div>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}
