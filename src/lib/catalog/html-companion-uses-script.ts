import fs from 'fs';
import path from 'path';

/**
 * Full HTML companions injected via `dangerouslySetInnerHTML` do not execute `<script>` tags.
 * When a docx/pptx item's companion includes scripts, the portal must embed it in an iframe instead.
 */
export function htmlCompanionContainsScriptTag(relativePath: string): boolean {
  const abs = path.join(process.cwd(), relativePath);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) {
    return false;
  }
  const raw = fs.readFileSync(abs, 'utf-8');
  return /<script\b/i.test(raw);
}
