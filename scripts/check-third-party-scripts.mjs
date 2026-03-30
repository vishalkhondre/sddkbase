#!/usr/bin/env node
/**
 * Fail if shipped HTML under out/ references external script origins (http/https).
 * First-party paths (/ _next / relative) are allowed.
 */
import fs from 'fs';
import path from 'path';

const OUT = path.join(process.cwd(), 'out');

function walkHtmlFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walkHtmlFiles(p, acc);
    else if (name.endsWith('.html')) acc.push(p);
  }
  return acc;
}

const external = /src\s*=\s*["']https?:\/\//i;
const files = walkHtmlFiles(OUT);

if (files.length === 0) {
  console.warn('[check-third-party-scripts] No HTML under out/ — run npm run build first (exit 0).');
  process.exit(0);
}

const violations = [];
for (const file of files) {
  const html = fs.readFileSync(file, 'utf-8');
  if (external.test(html)) {
    violations.push(path.relative(process.cwd(), file));
  }
}

if (violations.length > 0) {
  console.error(
    '[check-third-party-scripts] External script src found in:',
    violations.join(', ')
  );
  process.exit(1);
}

console.log('[check-third-party-scripts] OK — no external script src in', files.length, 'HTML files.');
process.exit(0);
