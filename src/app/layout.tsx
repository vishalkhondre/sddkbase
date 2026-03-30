import type { Metadata } from 'next';
import fs from 'fs';
import path from 'path';
import { ThemeProvider } from '@/components/theme-provider';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import './globals.css';

function readSite() {
  const fp = path.join(process.cwd(), 'config', 'site.json');
  const raw = JSON.parse(fs.readFileSync(fp, 'utf-8')) as {
    name: string;
    description: string;
    footer_text: string;
    footer_subtext: string;
  };
  return raw;
}

export const metadata: Metadata = {
  title: {
    default: readSite().name,
    template: `%s | ${readSite().name}`,
  },
  description: readSite().description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const site = readSite();
  const rrds =
    process.env.NEXT_PUBLIC_RRDS_URL?.trim() || 'http://10.254.14.53.ip.int:8080/';

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <SiteHeader siteName={process.env.NEXT_PUBLIC_SITE_NAME?.trim() || site.name} />
          <main className="flex-1">{children}</main>
          <SiteFooter footerText={site.footer_text} footerSubtext={site.footer_subtext} rrdsUrl={rrds} />
        </ThemeProvider>
      </body>
    </html>
  );
}
