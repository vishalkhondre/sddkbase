import React from 'react';

export default function ScaleIcon({ className }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 3v18" />
      <path d="M16 7l-4-4-4 4" />
      <path d="M5 12l-2 7h6l-2-7" />
      <path d="M19 12l-2 7h6l-2-7" />
    </svg>
  );
}
