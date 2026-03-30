# Portal update guide

Use this checklist when **adding or changing catalog content** so the static portal stays buildable and counts stay correct. Point another chat session at this file (repo root: `portal_update_guide.md`) for a shared workflow.

## Repository layout (relevant paths)

| Area | Path | Role |
|------|------|------|
| Catalog registration | `content/metadata/B##-*.json` | One JSON per item; drives `/content/[slug]`, Explore, home counts, search index, Info Map status |
| Artifacts | `content/**` (e.g. `content/sdd/`, `content/slides/`, `content/blog/`, `content/diagrams/`) | `file` / `html_file`; optional **`thumbnail`** (e.g. PNG) for cards + iframe fallback |
| Vocabularies & portal config | `config/*.json` | Categories, tags (FR-020), roles, domains, `info-map.json`, etc. |
| Info Map hierarchy | `config/info-map.json` | Planned tree; leaf status = catalog + `status` field |
| App | `src/` | Next.js App Router (static export) |

There is **no** repo-root `metadata/` folder; catalog lives under **`content/metadata/`**.

## Adding a new published item (DOCX + inline HTML pattern)

Typical pattern (matches existing B15 items):

1. **Add artifacts** under `content/` (paths are repo-relative in JSON):
   - `content/sdd/B##-my-item.docx` — primary download (common for SDD / SpecKit content)
   - `content/sdd/B##-my-item.html` — HTML fragment for inline reading
   - For **blog** items you can use `content/blog/B##-….docx` and `content/blog/B##-….html` instead; set `category` to `blog` and the same `file` / `html_file` paths in metadata.

2. **Add catalog JSON** `content/metadata/B##-my-item.json` with at least:
   - `slug`, `title`, `description`, `category`, `roles`, `branch`, `phase`, `format`, `file`, `status`
   - For inline HTML + DOCX: `"format": "docx"`, plus matching `"html_file"` and `"file"` paths (e.g. under `content/sdd/` or `content/blog/`)
   - `status`: `"published"` or `"coming-soon"`
   - Optional: `tags[]`, `related[]`, `author`, `date_published`, `date_updated`, `source`, `featured`, **`thumbnail`** (repo-relative image path for Explore / Featured / category `Card` thumbnails; with `format: html`, also used if the detail iframe errors)

3. **Register every tag in `config/tags.json`** (FR-020). The build loads catalog via `loadAllContentItems` and throws if any `tags[]` value is missing from that file. Add `{ "id": "...", "label": "..." }` entries.

4. **Optional but recommended**: `author` on published items (constitution / build warns if missing).

5. **Info Map** (`config/info-map.json`): if the slug should appear in the hierarchy, add or update the leaf under the right domain → branch → group or branch-level `items`. If the slug is missing from the map, the item still works in Explore and `/content/[slug]`; only the Info Map row is absent.

6. **Validate locally** (from repo root):

   ```bash
   npm test
   npm run build
   ```

   `prebuild` runs `sync-public-content`, `build-catalog-data`, and `build-search-index` so `public/` and `_data` stay in sync.

### Interactive HTML (`format: "html"`, no `html_file`)

- Use for full standalone pages (diagrams, steppers) under e.g. `content/slides/` or `content/diagrams/`.
- Metadata: `"format": "html"`, `"file": "content/slides/….html"` — **omit** `html_file`.
- Detail page uses **`HtmlEmbed`**: iframe (`sandbox="allow-scripts allow-same-origin"`) + **View Full Screen** (opens the same URL in a new tab).
- Example items: `B15-speckit-workflow-diagram`, `B15-sdd-workflow-slides`, `B15-spec-to-code-slides`.

### Blog posts (editorial / serif reading view)

- Set **`category`** to **`blog`** in metadata.
- The detail page wraps the HTML fragment with **`catalog-html-fragment--blog`**, which applies **Georgia / Times** (`src/app/globals.css`). Your fragment can also set `font-family: Georgia, …` on a root `<article>` (as in `B15-sdd-blog-why.html`) so body copy is serif while headings stay sans-serif if you style them that way in the HTML.

## What updates automatically on build

- **`public/content/`** — copy of `content/` for static hosting (see `scripts/sync-public-content.mjs`).
- **`public/_data/catalog.json`** and **`public/_data/search-index.json`** — derived from `content/metadata/B##-*.json`.
- **SSG routes** for `/content/[slug]` for every Markdown slug **plus** every catalog slug.

## Quick verification checklist (after a content add)

- [ ] `npm run build` succeeds (no unknown category / role / tag).
- [ ] `/content/{slug}` shows inline HTML when `html_file` is present and readable.
- [ ] “Download DOCX” (or PPTX/PNG label) points at `/{file}` under `public` after sync.
- [ ] Home **Browse by category**: category card count includes the item (counts are **all** catalog items in that category, not only published).
- [ ] **Published** totals: `computeCounts` `overall.published` counts items with `status === "published"` (e.g. Roadmap line).
- [ ] **Info Map** (`/info-map`): branch **X / Y** = published leaves / total leaves in `info-map.json` for that branch; green dot only when catalog exists and `status === "published"`.

## Common failures

| Symptom | Likely fix |
|---------|------------|
| `Unknown tag "…" (FR-020)` | Add tag id to `config/tags.json`. |
| `Unknown category "…"` | Use a `slug` from `config/categories.json`. |
| `Unknown role "…"` | Use slugs from `config/roles.json`. |
| Schema / Zod errors in `[catalog]` logs | Match `content-item` schema in `src/lib/schemas/content-item.ts` (slug pattern, enums, required fields). |
| Detail page: “Reading view file is missing” | Fix `html_file` path or add the HTML file. |
| Detail page: “DOCX file is not yet available” | Fix `file` path or add the binary; ensure `sync-public-content` ran. |

## Agent session notes (example: B15-spec-quality-gates)

Steps performed for this item:

1. Confirmed `content/metadata/B15-spec-quality-gates.json`, `content/sdd/B15-spec-quality-gates.html`, and `content/sdd/B15-spec-quality-gates.docx` exist.
2. Added missing controlled tags: `gates`, `checklist`, `validation` to `config/tags.json` (metadata already used `speckit`, `quality`, `sop`, `spec`, etc.).
3. Set `"author": "Platform Engineering"` on the metadata record to avoid repeated constitution VI warnings.
4. Ran `npm test` and `npm run build`; confirmed `/content/B15-spec-quality-gates` in the route list and inspected static output for `catalog-html-fragment` + `Download DOCX`.
5. Expected counts with **7** catalog items (all published): home **SOP** = **1** item; Info Map **Branch 15** = **7 / 10** with seven green (published) dots.

6. **B15-sdd-blog-why** (blog): added tags `blog`, `why`, `thought-leadership`, `ai`, `context`, `strategy`; artifacts under **`content/blog/`**; `category: blog` for serif wrapper + inline Georgia in HTML; **8** published items total; home **Blog** = **1** item.

7. **B15-spec-to-code-slides**: `format: html`, `file: content/slides/B15-spec-to-code-journey.html`, no `html_file`; tags `journey`, `slides`; artifact lives under **`content/slides/`**; **9** published items; iframe + View Full Screen; HTML defines **8** SpecKit stages (verified in unit test).

8. **B06 phase process maps (×5)**: `format: html`, `file` + **`thumbnail`** under `content/slides/phase*.html` / `.png`; **`thumbnail`** added to Zod + cards; detail pages use **`HtmlEmbedWithFallback`** (iframe + PNG on iframe `onError`). **14** published items total; **7** `interactive-slides` in catalog until **`B06-role-evolution-slides`** (Info Map only today) gets metadata + assets — then category count becomes **8**.

When repeating in another chat, attach **`portal_update_guide.md`** and the paths to any new JSON/files you added.
