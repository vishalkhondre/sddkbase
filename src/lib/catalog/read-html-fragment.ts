import fs from 'fs';
import path from 'path';

/**
 * Full HTML companions often repeat title/roles/publish bar already shown by the portal.
 * Strip `.doc-header` + metadata strip so Pattern 1 shows body only (styles preserved).
 * Fragment-only files (e.g. `<article>`) are returned unchanged.
 */
export function normalizeCatalogHtmlFragment(raw: string): string {
  const hasDocChrome = /<div\s+class="doc-header"/i.test(raw);
  if (!hasDocChrome) {
    return raw.trim();
  }

  const styles = [...raw.matchAll(/<style\b[^>]*>[\s\S]*?<\/style>/gi)]
    .map((m) => m[0])
    .join('\n');

  const bodyMatch = raw.match(/<body\b[^>]*>([\s\S]*)<\/body>/i);
  let bodyInner = bodyMatch ? bodyMatch[1] : raw;

  bodyInner = bodyInner.replace(
    /<div\s+class="doc-header"[^>]*>[\s\S]*?<\/div>\s*/i,
    ''
  );
  bodyInner = bodyInner.replace(
    /<div\s+style="background:\s*#fff[^"]*"[^>]*>[\s\S]*?<\/div>\s*/i,
    ''
  );

  bodyInner = bodyInner.trim();
  return styles ? `${styles}\n${bodyInner}` : bodyInner;
}

/** Read repo-relative HTML for inline detail rendering (normalized for portal chrome). */
export function readHtmlFragment(relativePath: string): string | null {
  const abs = path.join(process.cwd(), relativePath);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) {
    return null;
  }
  const raw = fs.readFileSync(abs, 'utf-8');
  return normalizeCatalogHtmlFragment(raw);
}
