'use client';

import type { ReactNode } from 'react';

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  children: ReactNode;
}

export function SiteMobileNav({ open, onOpenChange, children }: Props) {
  return (
    <div className="md:hidden">
      <button
        type="button"
        className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border border-border text-sm font-medium"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => onOpenChange(!open)}
      >
        Menu
      </button>
      {open && (
        <div id="mobile-nav" className="absolute left-0 right-0 top-16 border-b border-border bg-card px-4 pb-4 shadow-md">
          {children}
        </div>
      )}
    </div>
  );
}
