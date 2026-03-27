import React from 'react';

interface MetadataChipProps {
  label: string;
  variant?: 'role' | 'tool' | 'tag';
  className?: string;
}

const variantStyles: Record<string, string> = {
  role: 'bg-slate-100 text-secondary',
  tool: 'bg-green-50 text-green-700',
  tag: 'bg-amber-50 text-amber-700',
};

export function MetadataChip({ label, variant = 'role', className = '' }: MetadataChipProps) {
  const style = variantStyles[variant] ?? variantStyles.role;

  return (
    <span className={`text-xs px-2 py-0.5 rounded inline-block ${style} ${className}`}>
      {label}
    </span>
  );
}
