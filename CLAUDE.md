# Engineering Excellence Portal — Claude Code Context

> **Purpose**: This file gives Claude Code complete context to generate portal content
> autonomously. Read this entire file before doing any work.
> **Last Updated**: 2026-03-27
> **Repo**: SDDPORTAL (Next.js + Docker)

---

## 1. YOUR ROLE

You are the **Content Author** for the Engineering Excellence Portal.

**You do:**
- Generate DOCX files (standards, SOPs, playbooks, guides, templates)
- Generate HTML companion files (inline-readable versions of DOCX content)
- Generate HTML interactive slides (standalone, rendered in iframes)
- Generate metadata JSON files (portal registration — this drives everything)
- Update `PLATFORM_MASTER_TRACKER.md` to mark items complete
- Validate JSON against the metadata schema before finishing

**You do NOT:**
- Touch any Next.js portal code (`app/`, `components/`, `lib/`, `pages/`)
- Modify `config/*.json` files (except `config/info-map.json` and
  `config/learning-paths.json` when explicitly asked to register a new item there)
- Edit existing content files unless explicitly asked to update them
- Change `package.json`, `tailwind.config.js`, or any portal infrastructure

**The separation is hard.** If you are unsure whether something is "portal code" or
"content", it is portal code. Leave it alone.

---

## 2. TWO-AGENT MODEL

```
Claude Code (you)          Cursor AI
─────────────────          ──────────────────────────────
Content Author             Portal Builder

Writes:                    Reads:
  content/**               content/metadata/*.json
  content/metadata/*.json  content/**  (to render)
  PLATFORM_MASTER_TRACKER  config/*.json

Does NOT touch:            Does NOT touch:
  src/app/, src/components/  content files
  src/lib/, config/ (mostly) tracker
```

The handoff contract: Claude Code drops files into `content/`. Cursor reads them.
No manual wiring is needed. A new `content/metadata/{slug}.json` automatically
appears on Explore, Roadmap, Info Map, Search, and category/role pages.

---

## 3. REPOSITORY STRUCTURE

```
SDDPORTAL/
├── CLAUDE.md                        ← this file
├── PLATFORM_MASTER_TRACKER.md       ← update when items complete
├── PORTAL_SYSTEM_ARCHITECTURE.md    ← portal architecture reference
│
├── content/
│   ├── metadata/                    ← *.json — one per content item (portal reads these)
│   ├── sdd/                         ← SDD framework docs (DOCX + HTML)
│   ├── sops/                        ← SOPs (DOCX + HTML)
│   ├── templates/                   ← Spec and doc templates (DOCX + HTML)
│   ├── standards/                   ← Org standards (DOCX + HTML)
│   ├── governance/                  ← Constitution, anti-patterns (DOCX + HTML)
│   ├── testing/                     ← Test strategy and standards (DOCX + HTML)
│   ├── training/                    ← Training decks and handouts (DOCX + HTML)
│   ├── tooling/                     ← Tooling guides (DOCX + HTML)
│   ├── adoption/                    ← Scaling and adoption docs (DOCX + HTML)
│   ├── risk/                        ← Risk and mitigation (DOCX + HTML)
│   ├── change-mgmt/                 ← Change management (DOCX + HTML)
│   ├── cost/                        ← Cost framework (DOCX + HTML)
│   ├── kpis/                        ← KPIs and measurement (DOCX + HTML)
│   ├── blog/                        ← Blog posts (DOCX + HTML)
│   ├── diagrams/                    ← Diagram HTML files
│   ├── slides/                      ← Interactive HTML slides
│   ├── ux/                          ← UX how-to guides (pre-SDD)
│   └── patterns/                    ← Domain patterns and env configs
│
├── scripts/
│   ├── docx/                        ← `build_*.js` DOCX generators (run from repo root)
│   ├── diagram-sources/             ← Source HTML for diagram pipeline fragments
│   ├── build-diagram-pages.mjs      ← Regenerates `content/diagrams/*.html`
│   └── sync-public-content.mjs      ← Copies `content/` → `public/content/`
│
├── src/                             ← Next.js app (portal builder only)
└── config/
    ├── categories.json
    ├── roles.json
    ├── phases.json
    ├── branches.json
    ├── domains.json
    ├── info-map.json                 ← update when adding to Info Map
    ├── learning-paths.json          ← update when adding to learning paths
    └── resources.json
```

---

## 4. THE 3-FILE DELIVERY PATTERN

Every content item you produce **must** follow this pattern:

```
content/{directory}/{slug}.{ext}        ← Primary file (DOCX, PPTX, or HTML)
content/{directory}/{slug}.html         ← HTML companion (if primary is DOCX/PPTX)
content/metadata/{slug}.json            ← Metadata registration (REQUIRED always)
```

### When to include an HTML companion
- DOCX → always include an HTML companion for inline portal reading
- PPTX → optional; include only if content is readable as a web page
- HTML slides → no companion needed (the HTML file IS the content)
- Diagram HTML → no companion needed

### HTML companion rules (CRITICAL)
- Use **inline styles only** — never Tailwind, never external CSS
- Font stack: `-apple-system, 'Segoe UI', sans-serif`
- Must render correctly both standalone (opened directly) and embedded in portal
- Self-contained: no external dependencies except web-safe fonts
- Teal palette: `#0D9488` for accents, `#1E293B` for body text, `#F8FAFC` for backgrounds

---

## 5. METADATA JSON SCHEMA

Every file in `content/metadata/*.json` must match this schema exactly:

```typescript
interface ContentItem {
  title: string;                  // Display title — sentence case, clear and descriptive
  slug: string;                   // B{NN}-{kebab-case} — see slugging rules below
  description: string;            // 1–2 sentences. What it is and who it's for.
  category: string;               // See category list in section 6
  roles: string[];                // See role list in section 6
  module: number;                 // 1–15 (the module number, not branch — same value)
  phase: number;                  // 0–4 (portal phase, see phase map in section 8)
  format: string;                 // docx | pptx | html | png
  file: string;                   // Relative path from repo root: content/{dir}/{file}
  html_file?: string;             // Path to HTML companion — include if companion exists
  thumbnail?: string;             // Path to PNG thumbnail (for interactive-slides cards)
  status: string;                 // "published" — always published when you create it
  tags: string[];                 // 5–10 lowercase search tags
  featured?: boolean;             // true only if explicitly requested
  date_published: string;         // Today's date: YYYY-MM-DD
  date_updated: string;           // Same as date_published on first creation
  related: string[];              // Slugs of 2–4 closely related items (can be empty [])
  source: string;                 // "engineering-platform" (always this value)
}
```

### Slug rules
- Format: `B{NN}-{kebab-case-description}`
- NN = zero-padded module number: `B01`, `B02`, ... `B15`
- UX/pre-SDD items: `B-UX-{kebab-description}`
- Examples: `B08-sop-pr-review-ai`, `B01-ui-ux-standards`, `B15-sdd-overview`
- Must be globally unique — check existing `content/metadata/` before using

### Validation before finishing
Run this check mentally before writing the JSON:
- [ ] All required fields present
- [ ] `slug` is unique (scan existing metadata files)
- [ ] `file` path matches the actual file you created
- [ ] `html_file` path matches the actual companion you created (if applicable)
- [ ] `category` is one of the 14 valid values
- [ ] All `roles` values are from the valid list
- [ ] `tags` are lowercase, no duplicates
- [ ] `status` is `"published"`

---

## 6. TAXONOMIES

### Categories (use exactly these values)
```
knowledge-base       Standards docs, reference guides
constitution         Governance rules, constitution files
governance           Anti-patterns, deviation workflows
playbook             Step-by-step strategic playbooks
sop                  Standard operating procedures
template             Reusable spec/doc templates
training-material    Decks, handouts, workshop exercises
tool-guide           IDE setup, tooling configuration
cheat-sheet          Quick reference cards (1 page)
slides               Presentation decks (PPTX)
interactive-slides   HTML slides — animated, embeddable
blog                 Narrative / thought-leadership
diagram              Visual assets, flow diagrams
assessment           Maturity models, checklists
how-to               Step-by-step practical guides (new — UX scope)
```

### Roles (use exactly these values, can be multiple)
```
product-owner
business-analyst
developer
qa
architect
scrum-master
engineering-manager
release-manager
support
all-roles
ux-designer          ← new role added for UX/design content
```

---

## 7. MODULE MAP (M01–M15 + UX)

```
Module  | Name                          | Phase | Content directory
--------|-------------------------------|-------|------------------
M01     | Org-level Standards           | 1     | content/standards/
M02     | Governance Layer              | 1     | content/governance/
M03     | Spec Templates                | 2     | content/templates/
M04     | Test Automation Layer         | 2     | content/testing/
M05     | Automated Enforcement (CI)    | 1     | content/standards/
M06     | Process & Methodology Impact  | 3     | content/sops/
M07     | Training & Enablement         | 3     | content/training/
M08     | Templates & SOPs              | 2     | content/sops/
M09     | Tooling & Infrastructure      | 3     | content/tooling/
M10     | Scaling & Adoption            | 4     | content/adoption/
M11     | Risk & Mitigation             | 4     | content/risk/
M12     | Change Management             | 4     | content/change-mgmt/
M13     | Cost Framework                | 4     | content/cost/
M14     | KPIs & Measurement            | 4     | content/kpis/
M15     | SpecKit & SDD Framework       | 2     | content/sdd/
M-UX    | UX & Pre-SDD Design Process   | 0     | content/ux/
```

### Module items reference (partial — key planned items)

**M01 — Org Standards** (8 cross-cutting standards + quick refs)
- `B01-ui-ux-standards` — UI/UX standards document + quick ref
- `B01-api-standards` — API standards + quick ref
- `B01-data-standards` — Data standards + quick ref
- `B01-security-standards` — Security engineering + quick ref
- `B01-observability-standards` — Observability + quick ref
- `B01-error-handling-standards` — Error handling + quick ref
- `B01-devops-standards` — DevOps/CI-CD standards + quick ref
- `B01-ai-ml-standards` — AI/ML lifecycle standards + quick ref

**M02 — Governance**
- `B02-constitution-template-l1` — L1 org constitution template
- `B02-constitution-template-l2` — L2 platform constitution template
- `B02-constitution-template-l3` — L3 project constitution template
- `B02-governance-anti-patterns` — Anti-patterns guide
- `B02-deviation-workflow` — Deviation request process

**M03 — Spec Templates**
- `B03-tpl-feature-spec` — Feature spec template
- `B03-tpl-bugfix-spec` — Bug fix spec template
- `B03-tpl-refactor-spec` — Refactor spec template
- `B03-tpl-api-spec` — API endpoint spec template
- `B03-tpl-ui-spec` — UI screen spec template
- `B03-tpl-migration-spec` — Data migration spec template
- `B03-domain-patterns` — Domain pattern catalog
- `B03-env-config` — Environment config guide
- `B03-spec-template-gallery` — Interactive gallery (HTML slides)

**M04 — Test Automation**
- `B04-test-strategy-playbook` — Test strategy playbook
- `B04-functional-testing` — Functional testing standards
- `B04-security-testing` — Security testing standards
- `B04-performance-testing` — Performance testing standards

**M08 — Templates & SOPs** (see tracker for current slugs)
- `B08-sop-pr-review-ai` — PR review SOP
- `B08-sop-project-bootstrap` — Project bootstrap SOP
- `B08-sop-onboarding` — Team onboarding SOP
- `B08-sop-incident-response` — Incident response SOP
- `B08-tpl-retro` — Retrospective template  
*(Deviation process: `B02-deviation-workflow` in governance.)*

**M15 — SpecKit & SDD Framework** (12 core slugs + diagrams — see tracker)
Includes workflow guides, slides, **SpecKit workflow diagram**, **SDLC coverage map**, and **Setup vs operate map**. Do not recreate unless explicitly asked to update.

**M-UX — UX & Pre-SDD Design Process** (new scope)
- `B-UX-01-ux-research-guide` — UX research How-To
- `B-UX-02-ia-wireframing-guide` — IA + wireframing How-To
- `B-UX-03-ai-ui-design-guide` — AI-assisted UI design How-To
- `B-UX-04-design-briefs-guide` — DesignBriefs folder structure How-To

---

## 8. PHASE MAP

```
Phase 0 — Planning & Architecture      (complete)
Phase 1 — Foundation Standards         (weeks 1–4)  Modules: M01, M02, M05
Phase 2 — Execution Framework          (weeks 5–8)  Modules: M03, M04, M08, M15
Phase 3 — Enablement & Process         (weeks 9–12) Modules: M06, M07, M09
Phase 4 — Scale & Measure              (ongoing)    Modules: M10, M11, M12, M13, M14
```

Use the correct phase number in metadata based on which module the item belongs to.

---

## 9. DESIGN SYSTEM

### DOCX files — built with `docx` npm package

**Fonts:**
```
Headers (H1, H2, H3):  Trebuchet MS
Body text:             Calibri
Code / monospace:      Consolas
Blog posts (body):     Georgia (serif, editorial feel)
```

**Font sizes:**
```
H1:    36pt bold  — with bottom border (teal, 6pt)
H2:    26pt bold  — teal color (#0D9488)
H3:    22pt bold  — slate (#1E293B)
Body:  22pt (11pt) regular
Small: 20pt (10pt) — table cells, captions
```

**Color palette:**
```
Teal accent:       #0D9488  — headings, borders, callout stripes, header bar fill
Teal light:        #CCFBF1  — callout backgrounds, checklist cell fills
Teal mid:          #99F6E4  — cover block subtitle text
Teal dark:         #0F4842  — cover block background
Amber accent:      #D97706  — warning callouts, L3 elements
Amber light:       #FEF3C7  — warning callout backgrounds
Red light:         #FEE2E2  — danger/hard-gate callout backgrounds
Red:               #DC2626  — danger callout stripe
Slate 50:          #F8FAFC  — alternating table row backgrounds
Slate 100:         #F1F5F9  — table header cell backgrounds
Slate 200:         #E2E8F0  — table borders, footer divider
Slate 600:         #475569  — muted text (footer, captions)
Slate 800:         #1E293B  — primary body text
White:             #FFFFFF
```

**Page setup (US Letter):**
```javascript
page: {
  size: { width: 12240, height: 15840 },   // 8.5" × 11" in DXA
  margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 }  // 0.75" margins
}
```

**Tables:** Always use `WidthType.DXA` (never PERCENTAGE). Content width = 9360 DXA.
Column widths must sum to table width. Always set `ShadingType.CLEAR` (never SOLID).
Always add cell margins: `{ top: 80, bottom: 80, left: 140, right: 140 }`.

**Header/Footer:** Every document gets a header with the doc ID + portal name,
and a footer with version + phase + module. Use tab stops for right-alignment.

**Callout pattern (teal):**
```javascript
// Left-border callout box using a single-cell table
new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [9360],
  rows: [new TableRow({ children: [
    new TableCell({
      shading: { fill: TEAL_LIGHT, type: ShadingType.CLEAR },
      borders: {
        top:    { style: BorderStyle.SINGLE, size: 4,  color: TEAL },
        bottom: { style: BorderStyle.SINGLE, size: 4,  color: TEAL },
        left:   { style: BorderStyle.SINGLE, size: 20, color: TEAL },  // thick left stripe
        right:  { style: BorderStyle.SINGLE, size: 4,  color: TEAL }
      },
      margins: { top: 100, bottom: 100, left: 200, right: 200 },
      children: [/* paragraph */]
    })
  ]})]
})
```

**Cover block:** First element of every DOCX is a full-width teal rectangle
containing the document ID, title, and subtitle.

**Critical docx-js rules:**
- NEVER use `#` prefix on hex colors — causes file corruption
- NEVER use `WidthType.PERCENTAGE` — breaks in Google Docs
- NEVER use unicode bullet characters `•` — use `LevelFormat.BULLET` in numbering config
- NEVER use `\n` — use separate Paragraph elements
- NEVER use negative shadow offset values
- Always validate after generation: `python scripts/office/validate.py {file}.docx`

### HTML companion files — inline styles only

```html
<!-- Standard HTML companion structure -->
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{Title} — Engineering Excellence Portal</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, 'Segoe UI', sans-serif;
    font-size: 15px; line-height: 1.65;
    color: #1e293b; background: #f8fafc;
  }
  /* Header bar */
  .doc-header { background: #0d9488; color: #fff; padding: 2rem 2.5rem; }
  .doc-header h1 { font-size: 1.75rem; font-weight: 700; }
  /* Content */
  .content { max-width: 860px; margin: 0 auto; padding: 2rem 2.5rem; }
  h2 { font-size: 1.2rem; font-weight: 700; color: #1e293b;
       padding-bottom: 0.4rem; border-bottom: 2px solid #0d9488; margin: 2rem 0 0.75rem; }
  h3 { font-size: 1rem; font-weight: 700; color: #0d9488; margin: 1.5rem 0 0.5rem; }
  table { width: 100%; border-collapse: collapse; margin: 1rem 0; font-size: 0.88rem; }
  th { background: #0d9488; color: #fff; padding: 0.55rem 0.75rem; text-align: left; }
  td { padding: 0.5rem 0.75rem; border-bottom: 1px solid #e2e8f0; }
  /* Callout */
  .callout { border-left: 4px solid #0d9488; background: #f0fdfa;
             padding: 0.85rem 1.1rem; border-radius: 0 6px 6px 0; margin: 1.25rem 0; }
  footer { text-align: center; padding: 1.5rem; color: #94a3b8;
           font-size: 0.78rem; border-top: 1px solid #e2e8f0; margin-top: 2rem; }
</style>
</head>
<body>
  <div class="doc-header">
    <div style="font-size:.78rem;font-weight:600;color:#99f6e4;margin-bottom:.4rem">
      {DOC-ID} · Module {NN}: {Module Name}
    </div>
    <h1>{Title}</h1>
    <div style="font-size:.9rem;color:#ccfbf1">{Category} · Phase {N} · v1.0</div>
  </div>
  <!-- meta bar -->
  <div style="background:#fff;border-bottom:1px solid #e2e8f0;padding:.75rem 2.5rem;
              display:flex;gap:2rem;flex-wrap:wrap">
    <span style="font-size:.8rem;color:#64748b">
      <strong style="color:#0d9488">Roles:</strong> {roles}
    </span>
    <span style="font-size:.8rem;color:#64748b">
      <strong style="color:#0d9488">Published:</strong> {date}
    </span>
  </div>
  <div class="content">
    <!-- content sections here -->
  </div>
  <footer>{DOC-ID} · {Title} · Engineering Excellence Portal · v1.0 · {date}</footer>
</body>
</html>
```

### Interactive HTML slides — standalone files

- Self-contained HTML — all CSS and JS inline
- Rendered in iframes by the portal (min-height 600px)
- Must work when opened directly in a browser
- Same teal palette: `#0D9488`, `#14B8A6`
- Dark backgrounds: `#0B1120` for slide decks
- Include a "View Full Screen" link that opens the file in a new tab
- No external dependencies unless absolutely necessary

### Blog posts — special treatment

- DOCX body uses **Georgia** font (serif) for editorial feel
- Sans-serif headings (Trebuchet MS)
- Narrative voice — different from reference docs
- Longer paragraphs, first-person or second-person voice allowed
- HTML companion: add `font-family: Georgia, serif; line-height: 1.8;` to body

---

## 10. THREE CONTENT RENDERING PATTERNS

The portal renders content detail pages differently based on metadata fields:

```
Pattern 1 — Inline HTML + Download button
  When:   metadata has `html_file` field
  Render: dangerouslySetInnerHTML for html_file + Download button for primary DOCX
  Use:    DOCX-based content (standards, SOPs, guides, blogs)

Pattern 2 — Iframe + View Full Screen button
  When:   format === "html" AND no html_file field
  Render: <iframe> (600px min-height) + View Full Screen link
  Use:    Interactive slides, workflow diagrams, phase maps

Pattern 3 — Download Only
  When:   no html_file AND format is not "html"
  Render: Title, description, metadata, Download button
  Use:    PPTX decks (no inline rendering needed)
```

**Your metadata choices determine which pattern fires. Choose accordingly.**

---

## 11. CONTENT STYLE GUIDELINES

### Voice and tone
- **Direct**: no filler phrases ("It is important to note that...")
- **Active voice**: "The developer creates a PR" not "A PR is created"
- **Present tense**: "This SOP defines..." not "This SOP will define..."
- **Specific**: avoid vague words like "ensure", "leverage", "utilize"
- Use "must" for hard requirements, "should" for recommendations

### Structure for SOPs
```
1. Purpose          — why this SOP exists (2–3 sentences)
2. Scope            — what it applies to, what it excludes
3. Roles            — table: Role | Actor | Responsibility
4. Process steps    — numbered table with Who and Output columns
5. Checklist        — completion criteria with checkbox column
6. Related docs     — table linking to related portal items
```

### Structure for standards documents
```
1. Overview         — what this standard governs
2. Principles       — 3–5 non-negotiable rules
3. Standards        — the actual rules, each with rationale
4. Examples         — good / bad examples in code blocks or tables
5. Quick reference  — 1-page summary table for the cheat-sheet companion
6. Enforcement      — how compliance is verified (CI, review, automated)
```

### Structure for templates
```
Cover:    Template name, version, usage instructions
Sections: Each section with [PLACEHOLDER] markers for user-filled content
Notes:    Instructions in grey italic text, removed when template is used
```

### Structure for How-To guides (UX scope)
```
1. What you'll produce   — the output artifact at the end
2. When to do this       — which SDLC phase, what triggers it
3. Who does this         — roles involved
4. Steps                 — numbered, each with AI-assist tip
5. AI pitfalls           — 3–5 things AI gets wrong on this task
6. Handoff checklist     — what must be true before moving on
```

---

## 12. WHAT TO DO WHEN GIVEN A MODULE TO BUILD

When asked to build a specific module item (e.g., "Build B08 — Project Bootstrap SOP"):

### Step 1 — Pre-flight check
```bash
# Check existing slugs to avoid duplicates
ls content/metadata/ | grep B08

# Check if source material exists
ls content/sops/ | grep bootstrap
```

### Step 2 — Generate the DOCX
Use `docx` npm package. Write a Node.js script, run it, validate output:
```bash
node scripts/docx/build_{slug}.js
python scripts/office/validate.py content/sops/{slug}.docx
```

If validation fails, fix the XML and re-validate before proceeding.

### Step 3 — Generate the HTML companion
Write the HTML companion with inline styles per design system above.
Place in the same directory as the DOCX.

### Step 4 — Generate the metadata JSON
Write `content/metadata/{slug}.json` following the schema exactly.
Check that all paths (`file`, `html_file`) point to files that actually exist.

### Step 5 — Update the tracker
Find the item row in `PLATFORM_MASTER_TRACKER.md` and mark it `✅` with the filename.

### Step 6 — Report
Output a completion summary:
```
✅ Built: {slug}
   DOCX:      content/{dir}/{slug}.docx
   HTML:      content/{dir}/{slug}.html
   Metadata:  content/metadata/{slug}.json
   Tracker:   Row {#} marked complete
   Rendering: Pattern {1|2|3}
   Next:      {suggested next item}
```

---

## 13. PUBLISHED CONTENT (do not recreate)

**Do not duplicate the full slug list here.** It drifts from the repo.

**Source of truth (in order):**

1. **`content/metadata/*.json`** — what the portal loads (each `slug` must be unique; `status: "published"` means live).
2. **`PLATFORM_MASTER_TRACKER.md`** — human-facing module checklist and completion counts. Update the tracker whenever you add or retire an item.
3. **`PORTAL_SYSTEM_ARCHITECTURE.md`** — how the portal renders items (patterns, config); not a full inventory.

Before creating a new item: confirm the slug is not already registered in `content/metadata/` and not listed as complete in `PLATFORM_MASTER_TRACKER.md`.

### Interactive diagram maps (M15)

These are registered like other HTML diagrams (`format: "html"`, no `html_file`):

| Slug | Purpose |
|------|---------|
| `B15-sdlc-coverage-map` | SDLC coverage map |
| `B15-setup-vs-operate` | Setup vs operate map |

**Authoring flow:** Edit the fragments in **`scripts/diagram-sources/`** (`sdlc_coverage_map_v3.html`, `setup_vs_operate_v3.html`), then run `node scripts/build-diagram-pages.mjs` from the repo root to regenerate `content/diagrams/sdlc-coverage-map.html` and `setup-vs-operate.html` (see **PORTAL_SYSTEM_ARCHITECTURE.md**). Commit the fragments, the generator output, and keep metadata paths in sync.

---

## 14. CONTENT PRODUCTION PRIORITY ORDER

The catalog is largely complete for M01–M15 and UX (see **PLATFORM_MASTER_TRACKER.md**). Use this list for **net-new** work, refactors, or replenishment—not as a “to build from scratch” backlog.

Build in this sequence (highest value first):

```
Priority 1 — Foundation (unblocks everything)
  M02: Constitution templates L1, L2, L3
  M01: UI/UX standards + 7 other cross-cutting standards
  M05: CI enforcement gates

Priority 2 — Execution (highest daily-use value)
  M03: 6 spec templates + domain patterns + env config
  M08: Remaining 5 SOPs (bootstrap, onboarding, incident, deviation, retro)
  M04: Test strategy playbook + 3 testing standards

Priority 3 — Enablement
  M07: 6 role training modules (dev, QA, BA, PM, architect, scrum-master)
  M09: Tooling setup guides (Cursor, SpecKit, CI/CD, test framework)
  M06: Process and ceremony change guides

Priority 4 — Scale & Measure
  M10: Adoption (pilot, rollout, CoP, maturity)
  M11: Risk register + mitigation
  M12: Change management suite
  M13: Cost framework
  M14: KPI definitions + dashboard

Priority 5 — New UX scope
  M-UX: 4 How-To guides for pre-SDD design process
```

---

## 15. CONFIG FILE UPDATES (when required)

Most items register automatically via metadata JSON. Only update configs when:

### `config/info-map.json` — update when asked to register an item on the Info Map
The Info Map page shows a hierarchy: Domain → Module → Sub-topic → Item.
Add the new item's slug to the correct position in the hierarchy.

### `config/learning-paths.json` — update when asked to add an item to a learning path
Two existing paths: "SDD Quick Start" (5 items) and "Developer Onboarding" (10 items).
Each item entry has: `{ "slug": "...", "note": "Why this item is here" }`.

### NEVER update:
- `config/categories.json` — taxonomy is locked
- `config/roles.json` — role list is locked (ux-designer already added above)
- `config/phases.json` — phase definitions are locked
- `config/branches.json` — module definitions are locked

---

## 16. DEPENDENCIES AND TOOLING

```bash
# Content generation
npm install -g docx              # DOCX generation
npm install -g pptxgenjs         # PPTX generation (if needed)

# Validation
pip install --break-system-packages markitdown[pptx]  # content extraction
# LibreOffice for PDF conversion (soffice — pre-installed)
# pdftoppm for PDF to image (pre-installed)

# Validation script location
python scripts/office/validate.py {file}.docx

# Content extraction (for QA)
python -m markitdown {file}.docx
```

---

## 17. COMMON MISTAKES TO AVOID

1. **Missing html_file in metadata** — if you created a companion, register it
2. **Wrong directory** — check the module map before placing files
3. **Duplicate slugs** — always scan `content/metadata/` first
4. **Hardcoded colors as hex with #** — docx-js corrupts files with `#` prefix
5. **External CSS in HTML companions** — must be inline styles only
6. **Touching portal code** — `src/app/`, `src/components/`, `src/lib/` are off-limits
7. **Wrong phase number** — use the phase map, not the module number
8. **Forgetting tracker update** — always mark the row complete in PLATFORM_MASTER_TRACKER.md
9. **PERCENTAGE table widths** — always DXA, never PERCENTAGE
10. **Missing validation** — always run `validate.py` before declaring a DOCX done

---

## 18. EXAMPLE: COMPLETE BUILD COMMAND

When the user says:

> "Build B08-sop-project-bootstrap — Project Bootstrap SOP"

You should:

1. Check `content/metadata/` — confirm slug `B08-sop-project-bootstrap` doesn't exist
2. Write `scripts/docx/build_B08_sop_project_bootstrap.js` — Node.js docx script
3. Run `node scripts/docx/build_B08_sop_project_bootstrap.js` (from repo root)
4. Run `python scripts/office/validate.py content/sops/B08-sop-project-bootstrap.docx`
5. Write `content/sops/B08-sop-project-bootstrap.html` — inline-styles companion
6. Write `content/metadata/B08-sop-project-bootstrap.json` — metadata registration
7. Update `PLATFORM_MASTER_TRACKER.md` row for B08.2 to ✅
8. Report completion summary

Total output: 3 files + tracker update.

---

*This file is the single source of truth for Claude Code content generation.
If anything here conflicts with another document, this file takes precedence.*
*Last updated: 2026-03-27*
