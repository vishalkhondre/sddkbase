import React from 'react';
import { getContentTypeConfig } from '@/lib/content-type-config';
import {
  GraduationCapIcon,
  LibraryIcon,
  ClipboardIcon,
  ZapIcon,
  ScaleIcon,
  FileIcon,
  WrenchIcon,
  PlayIcon,
  PenIcon,
  PresentationIcon,
  ImageIcon,
} from '@/components/icons';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCapIcon,
  LibraryIcon,
  ClipboardIcon,
  ZapIcon,
  ScaleIcon,
  FileIcon,
  WrenchIcon,
  PlayIcon,
  PenIcon,
  PresentationIcon,
  ImageIcon,
};

interface ContentTypeBadgeProps {
  contentType: string;
  className?: string;
}

export function ContentTypeBadge({ contentType, className = '' }: ContentTypeBadgeProps) {
  const config = getContentTypeConfig(contentType);
  const IconComponent = iconMap[config.iconName] ?? FileIcon;

  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded ${config.bgColor} ${config.textColor} ${className}`}
    >
      <IconComponent className="w-3.5 h-3.5" />
      {config.label}
    </span>
  );
}
