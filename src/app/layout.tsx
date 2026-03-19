import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'SDD Knowledge Portal',
  description:
    'Internal knowledge hub for Spec-Driven Development and AI-Accelerated SDLC adoption.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-background text-slate-900 min-h-screen flex flex-col">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
          <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link
                href="/"
                className="text-xl font-bold text-primary tracking-tight"
              >
                SDD Knowledge Portal
              </Link>
              <nav className="flex items-center gap-6">
                <Link
                  href="/"
                  className="text-sm font-medium text-secondary hover:text-primary transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/browse"
                  className="text-sm font-medium text-secondary hover:text-primary transition-colors"
                >
                  Browse All
                </Link>
                <Link
                  href="/learning-paths"
                  className="text-sm font-medium text-secondary hover:text-primary transition-colors"
                >
                  Learning Paths
                </Link>
              </nav>
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
          <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted">
            SDD Knowledge Portal &mdash; Spec-Driven Development &amp;
            AI-Accelerated SDLC
          </div>
        </footer>
      </body>
    </html>
  );
}
