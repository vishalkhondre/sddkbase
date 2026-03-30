import Link from 'next/link';

interface Props {
  footerText: string;
  footerSubtext: string;
  rrdsUrl: string;
}

export function SiteFooter({ footerText, footerSubtext, rrdsUrl }: Props) {
  return (
    <footer className="bg-card border-t border-border py-8 mt-auto">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground space-y-3">
        <p>{footerText}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/explore" className="hover:text-primary min-h-[44px] inline-flex items-center">
            Explore
          </Link>
          <Link href="/info-map" className="hover:text-primary min-h-[44px] inline-flex items-center">
            Info Map
          </Link>
          <Link href="/roadmap" className="hover:text-primary min-h-[44px] inline-flex items-center">
            Roadmap
          </Link>
          <Link
            href="/content/B15-sdlc-coverage-map"
            className="hover:text-primary min-h-[44px] inline-flex items-center"
          >
            SDLC map
          </Link>
          <Link
            href="/content/B15-setup-vs-operate"
            className="hover:text-primary min-h-[44px] inline-flex items-center"
          >
            Setup vs operate
          </Link>
          <Link href="/about" className="hover:text-primary min-h-[44px] inline-flex items-center">
            About
          </Link>
          <a
            href={rrdsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary min-h-[44px] inline-flex items-center"
          >
            Design System ↗
          </a>
        </div>
        <p className="text-xs text-[#001f4d] dark:text-[#8ab4f8]">{footerSubtext}</p>
      </div>
    </footer>
  );
}
