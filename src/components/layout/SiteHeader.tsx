'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SiteMobileNav } from '@/components/layout/SiteMobileNav';

interface Props {
  siteName: string;
}

export function SiteHeader({ siteName }: Props) {
  const [open, setOpen] = useState(false);

  const links = (
    <>
      <Link
        href="/"
        className="text-sm font-medium text-muted-foreground hover:text-primary min-h-[44px] inline-flex items-center"
      >
        Home
      </Link>
      <Link
        href="/explore"
        className="text-sm font-medium text-muted-foreground hover:text-primary min-h-[44px] inline-flex items-center"
      >
        Explore
      </Link>
      <Link
        href="/learning-paths"
        className="text-sm font-medium text-muted-foreground hover:text-primary min-h-[44px] inline-flex items-center"
      >
        Learning Paths
      </Link>
      <Link
        href="/info-map"
        className="text-sm font-medium text-muted-foreground hover:text-primary min-h-[44px] inline-flex items-center"
      >
        Info Map
      </Link>
      <Link
        href="/roadmap"
        className="text-sm font-medium text-muted-foreground hover:text-primary min-h-[44px] inline-flex items-center"
      >
        Roadmap
      </Link>
      <Link
        href="/content/B15-sdlc-coverage-map"
        className="text-sm font-medium text-muted-foreground hover:text-primary min-h-[44px] inline-flex items-center"
      >
        SDLC map
      </Link>
      <Link
        href="/content/B15-setup-vs-operate"
        className="text-sm font-medium text-muted-foreground hover:text-primary min-h-[44px] inline-flex items-center"
      >
        Setup vs operate
      </Link>
      <Link
        href="/resources"
        className="text-sm font-medium text-muted-foreground hover:text-primary min-h-[44px] inline-flex items-center"
      >
        Resources
      </Link>
      <Link
        href="/about"
        className="text-sm font-medium text-muted-foreground hover:text-primary min-h-[44px] inline-flex items-center"
      >
        About
      </Link>
    </>
  );

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold text-primary tracking-tight min-h-[44px] flex items-center">
            {siteName}
          </Link>
          <nav className="hidden md:flex items-center gap-6">{links}</nav>
          <SiteMobileNav open={open} onOpenChange={setOpen}>
            <nav className="flex flex-col gap-4 py-4">{links}</nav>
          </SiteMobileNav>
        </div>
      </div>
    </header>
  );
}
