# Engineering Excellence Portal — System Architecture & Consistency Audit

## How This Portal Is Built

This portal is built using a **two-agent model**:

- **Claude (Anthropic)** = Content Author. Produces all content files (DOCX, HTML, interactive slides) and their metadata registration files (JSON). Claude does NOT touch the portal codebase.
- **Cursor AI** = Portal Builder. Builds and maintains the Next.js application, reads the content and config files, and renders the portal. Cursor does NOT author content.

The **handoff contract** between them is simple: Claude delivers files into specific directories, Cursor reads those files at build time and renders the portal. No manual wiring is needed — adding a new metadata JSON file should automatically make the content appear everywhere it belongs.

---

## The 3-File Delivery Pattern

Every content item Claude produces follows this pattern:

```
content/{directory}/{filename}.{ext}         ← The primary content file (DOCX, PPTX, or HTML)
content/{directory}/{filename}.html          ← Optional HTML companion for inline portal reading
content/metadata/{slug}.json                 ← Metadata registration — THIS is what the portal reads
```

When a new metadata JSON appears in `content/metadata/`, the portal should automatically:
1. Show the item on the **Explore** page (filtered by category, role, branch)
2. Update counts on the **Roadmap** page (phase-level and overall)
3. Update circles and counts on the **Info Map** page (green circle, branch/domain counts)
4. Include it in **Search** results
5. Show it in **Learning Paths** if it's referenced in `config/learning-paths.json`
6. Show it in **Featured** if `"featured": true` in metadata
7. Make it browsable by **Category** and **Role** on the home page

**If any of these require manual code changes when a new item is added, that's a bug in the architecture.** The system should be fully config/metadata-driven.

---

## Content Rendering — Three Patterns

The content detail page (`/content/{slug}`) should render differently based on metadata fields:

### Pattern 1: Inline HTML + Download
**When:** metadata has `html_file` field
**Render:** Read the HTML file, render inline using `dangerouslySetInnerHTML`. Show a "Download" button for the primary `file` (DOCX/PPTX).
**Examples:** B15-sdd-overview, B15-speckit-workflow, B15-spec-anatomy, B15-spec-quality-gates, B15-sdd-blog-why, B15-speckit-commands

### Pattern 2: Iframe + View Full Screen
**When:** `format === "html"` AND no `html_file` field
**Render:** Embed the `file` in an `<iframe>` (min-height 600px, width 100%, no border). Show a "View Full Screen" button that opens the HTML in a new tab.
**Examples:** B15-speckit-workflow-diagram, B15-sdd-workflow-slides, B15-spec-to-code-slides, B06-phase1-requirements-slides (and all 5 phase maps)

### Pattern 3: Download Only
**When:** no `html_file` AND `format !== "html"` (e.g., format is "pptx" or "docx" without an HTML companion)
**Render:** Show title, description, metadata, and a "Download" button only.
**Examples:** None currently (all items have either html_file or are format:html), but this will be needed for future PPTX decks.

### Rendering logic (pseudocode):
```
if (metadata.html_file) {
  // Pattern 1: inline HTML + download button
  renderInlineHTML(metadata.html_file)
  showDownloadButton(metadata.file)
} else if (metadata.format === "html") {
  // Pattern 2: iframe + full screen
  renderIframe(metadata.file)
  showFullScreenButton(metadata.file)
} else {
  // Pattern 3: download only
  showDownloadButton(metadata.file)
}
```

### Thumbnail Support
**When:** metadata has `thumbnail` field (a PNG path)
**Use:** Show as card image on Explore page, category browsing, and featured cards. On the content detail page, use as a fallback/preview if iframe fails.
**Examples:** B06-phase1-requirements-slides through B06-phase5-release-slides

---

## Metadata JSON Schema

Every file in `content/metadata/*.json` follows this schema:

```typescript
interface ContentItem {
  title: string;                    // Display title
  slug: string;                     // URL-safe ID, used in /content/{slug}
  description: string;              // 1-2 sentence summary
  category: string;                 // knowledge-base | cheat-sheet | constitution | governance | sop | template | playbook | slides | interactive-slides | training-material | tool-guide | blog | diagram | assessment
  roles: string[];                  // product-owner | business-analyst | developer | qa | architect | scrum-master | engineering-manager | release-manager | support | all-roles
  branch: number;                   // 1-15
  phase: number;                    // 0-4
  format: string;                   // docx | pptx | html | png
  file: string;                     // Path to primary content file
  html_file?: string;               // Path to inline HTML companion (Pattern 1)
  thumbnail?: string;               // Path to PNG thumbnail for cards
  status: string;                   // published | coming-soon
  tags: string[];                   // Free-form tags for search
  featured?: boolean;               // Show on home page featured section
  date_published: string;           // YYYY-MM-DD
  date_updated: string;             // YYYY-MM-DD
  related: string[];                // Slugs of related items
  source: string;                   // engineering-platform | ai-sdlc-project
}
```

Ensure `lib/types.ts` includes ALL these fields, especially: `html_file`, `thumbnail`, `featured`, `source`.

---

## Config Files

The portal reads these config files at build time:

| File | Purpose |
|------|---------|
| `config/site.json` | Site name, tagline, environment variables |
| `config/categories.json` | Category definitions (14 internal + 1 external link to Design System) |
| `config/roles.json` | Role definitions for filtering |
| `config/phases.json` | Phase definitions (1-4) with names, week ranges, statuses |
| `config/branches.json` | Branch definitions (1-15) with names and phase mapping |
| `config/domains.json` | Domain groupings for the 5 explore-by-domain cards |
| `config/learning-paths.json` | Learning path definitions with sections and item references |
| `config/info-map.json` | Full content hierarchy for the Info Map page |

**Featured (home page):** Not a config file. Items with `"featured": true` in their **metadata JSON** are shown in the Featured section (up to **3** cards, newest `date_published` first). No separate featured list to maintain.

---

## Currently Published Content — 14 Items

### Branch 15: SpecKit & SDD Framework (9 items)
| Slug | Title | Category | Rendering |
|------|-------|----------|-----------|
| B15-sdd-overview | SDD Overview Guide | knowledge-base | Pattern 1 (inline + download) |
| B15-speckit-workflow | SpecKit Workflow Guide | knowledge-base | Pattern 1 |
| B15-speckit-workflow-diagram | SpecKit Workflow Diagram | diagram | Pattern 2 (iframe) |
| B15-speckit-commands | SpecKit Command Reference | cheat-sheet | Pattern 1 |
| B15-spec-anatomy | Spec Anatomy Guide | knowledge-base | Pattern 1 |
| B15-spec-quality-gates | Spec Quality Gates | sop | Pattern 1 |
| B15-sdd-blog-why | Why SDD Matters (blog) | blog | Pattern 1 |
| B15-sdd-workflow-slides | SDD Workflow Slides | interactive-slides | Pattern 2 (iframe) |
| B15-spec-to-code-slides | Spec-to-Code Journey | interactive-slides | Pattern 2 (iframe) |

### Branch 6: Process & Methodology Impact (5 items)
| Slug | Title | Category | Rendering |
|------|-------|----------|-----------|
| B06-phase1-requirements-slides | Phase 1: Requirements | interactive-slides | Pattern 2 + thumbnail |
| B06-phase2-design-slides | Phase 2: Design | interactive-slides | Pattern 2 + thumbnail |
| B06-phase3-code-slides | Phase 3: Code | interactive-slides | Pattern 2 + thumbnail |
| B06-phase4-test-slides | Phase 4: Test | interactive-slides | Pattern 2 + thumbnail |
| B06-phase5-release-slides | Phase 5: Release | interactive-slides | Pattern 2 + thumbnail |

---

## Consistency Audit Checklist

Please verify ALL of the following. Fix anything that doesn't match:

### 1. Metadata & Types
- [ ] `lib/types.ts` ContentItem interface includes: `html_file?: string`, `thumbnail?: string`, `featured?: boolean`, `source?: string`
- [ ] `lib/content.ts` (or equivalent) reads from `content/metadata/*.json` — NOT from root `metadata/`
- [ ] All 14 metadata JSON files are in `content/metadata/` and parseable
- [ ] No stale metadata files from the old SDD Knowledge Portal remain

### 2. Content Detail Pages — Rendering
- [ ] `/content/B15-sdd-overview` renders inline HTML + Download DOCX button
- [ ] `/content/B15-speckit-commands` renders inline HTML + Download DOCX button
- [ ] `/content/B15-sdd-blog-why` renders inline HTML (serif font) + Download DOCX button
- [ ] `/content/B15-speckit-workflow-diagram` renders in iframe + View Full Screen button
- [ ] `/content/B15-sdd-workflow-slides` renders in iframe + View Full Screen button
- [ ] `/content/B15-spec-to-code-slides` renders in iframe + View Full Screen button (interactive stepper works)
- [ ] `/content/B06-phase1-requirements-slides` renders in iframe + View Full Screen button
- [ ] All 5 phase maps (B06-phase1 through B06-phase5) render correctly

### 3. Home Page
- [ ] Hero section shows correct total published count (14)
- [ ] Featured section shows items where `featured: true` (currently: B15-sdd-blog-why)
- [ ] Browse by Category shows correct counts:
  - knowledge-base: 4 (overview, workflow, spec-anatomy, + workflow-diagram if categorised correctly)
  - cheat-sheet: 1 (commands)
  - sop: 1 (quality-gates)
  - blog: 1 (sdd-blog-why)
  - diagram: 1 (workflow-diagram)
  - interactive-slides: 6 (sdd-workflow-slides, spec-to-code, + 5 phase maps)
- [ ] Browse by Role shows items filtered correctly based on `roles` arrays

### 4. Explore Page
- [ ] Shows all 14 published items
- [ ] Filtering by category works
- [ ] Filtering by role works
- [ ] Search works across title, description, and tags

### 5. Roadmap Page
- [ ] Overall count: 14 published
- [ ] Phase 1 (Foundation Standards): 0 items
- [ ] Phase 2 (Execution Framework): 9 items (all Branch 15)
- [ ] Phase 3 (Enablement & Process): 5 items (all Branch 6 phase maps)
- [ ] Phase 4 (Scale & Measure): 0 items

### 6. Info Map Page
- [ ] Route `/info-map` exists and is in the nav between "Learning Paths" and "Roadmap"
- [ ] Summary stats: 14 Published / remaining / total
- [ ] "SDD & specifications" domain expanded by default (has most recent content)
- [ ] Branch 15 shows 9/10 with 9 green circles and 1 empty (B15-repo-structure)
- [ ] Branch 6 shows 5 green circles for the 5 phase maps
- [ ] All other items show empty circles
- [ ] Green circles are clickable links to `/content/{slug}`

### 7. Learning Paths
- [ ] `/learning-paths` shows 2 cards: "SDD Quick Start" and "Developer Onboarding Path"
- [ ] SDD Quick Start has 4 sections, 5 items — all clickable (all published)
- [ ] Developer Onboarding has 5 sections, 10 items — all clickable
- [ ] Item notes render as muted subtitles

### 8. Search
- [ ] Search for "speckit" returns relevant items
- [ ] Search for "phase 1 requirements" returns the phase map
- [ ] Search for "quality gates" returns B15-spec-quality-gates

### 9. Navigation
- [ ] Nav order: Home · Explore · Learning Paths · Info Map · Roadmap · Search
- [ ] Footer links work: Explore, Design System (external)
- [ ] Breadcrumbs work on all detail pages

### 10. No Stale Content
- [ ] No "Welcome to the SDD Knowledge Portal" text on home page
- [ ] No metadata from old portal versions
- [ ] No broken links to non-existent content

---

## Architecture Principle: Zero-Touch Content Addition

The most important architectural test:

> **When Claude delivers a new 3-file package (DOCX + HTML + JSON) and they are placed in the correct directories, does the new item automatically appear on every relevant page without any code changes?**

If the answer is "no" for any page, that page has a hardcoded dependency that needs to be refactored to read from metadata dynamically.

The ONLY exceptions where a config file update is needed:
- **Info Map**: new items must be added to `config/info-map.json` (because the hierarchy is manually curated, not auto-derived)
- **Learning Paths**: new items must be added to `config/learning-paths.json` (because path sequencing is manually curated)

**Featured** is metadata-only: set `"featured": true` on the item in `content/metadata/{slug}.json` (no config file).

Everything else (Explore, Roadmap, Category counts, Role filtering, Search, home Featured picks) should be fully automatic from metadata alone.

---

## Current state summary (verified)

| Area | Status |
|------|--------|
| 14 published items | All rendering correctly |
| 3 rendering patterns | Inline HTML, iframe, download-only |
| Home page | Featured from metadata; correct counts |
| Explore | Filtering, search; default = published |
| Roadmap | Phase 2: 9, Phase 3: 5 |
| Info Map | Circles, counts, accordion |
| Learning Paths | 2 paths, notes, all items clickable |
| Search | Matches title, description, tags |
| Zero-touch principle | New metadata JSON = automatic everywhere |

The portal is clean, consistent, and architecturally sound. Future content batches work by dropping files in the right places (metadata + assets) with no portal code changes, aside from curated surfaces (Info Map, Learning Paths) when you want an item in those views.
