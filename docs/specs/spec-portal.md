# spec.md — Engineering Excellence Portal

> **Feature**: Engineering Excellence Portal — content-driven knowledge hub
> **Owner**: Platform Engineering
> **Created**: 2026-03-21
> **Status**: Draft
> **Repo**: SDDPORTAL
> **Stack**: Next.js 14+ (App Router) · Tailwind CSS · TypeScript · Docker

---

## 1. What This Is

A static content portal that serves 113+ engineering content pieces (DOCX, PPTX, HTML, PNG) across 15 topic branches and 4 delivery phases. Content is authored externally (by Claude AI) and committed to the repo as files + JSON metadata. The portal discovers metadata at build time, renders pages, and serves content files for download or inline viewing.

This spec defines the portal skeleton — routes, components, data model, config schemas, and the content integration contract. It does NOT define the content itself.

### 1.1 Key Architectural Constraint

**Two authoring tools, one repo.** Content files and metadata JSON are authored by Claude AI and committed to the `content/` and `metadata/` directories. The portal app code is authored by Cursor AI in `app/`, `components/`, `lib/`, and `config/`. Both tools commit to the same GitHub repo. The integration contract (Section 4) is the handshake that makes this work.

### 1.2 External Design System

The Regal Rexnord Design System (RRDS) is a separate site hosted independently. This portal does NOT replicate RRDS content. A single "Design System" card on the home page links out to the RRDS URL. The URL is configurable via `NEXT_PUBLIC_RRDS_URL` environment variable.

---

## 2. Site Map & Routes

```
Route                              Page                    Data Source
─────────────────────────────────────────────────────────────────────────
/                                  Home                    All metadata + config/*
/explore                           Filterable grid         All metadata (client-side filter)
/explore?category={slug}           Pre-filtered            URL query params
/explore?role={slug}               Pre-filtered            URL query params
/explore?phase={1|2|3|4}           Pre-filtered            URL query params
/explore?branch={1..15}            Pre-filtered            URL query params
/explore?domain={slug}             Pre-filtered            URL query params
/explore?format={docx|pptx|html|png} Pre-filtered          URL query params
/explore?q={search}                Search                  URL query params
/content/[slug]                    Content detail          Single metadata entry
/learning-paths                    LP index                config/learning-paths.json
/learning-paths/[role]             Role LP                 config/learning-paths.json
/roadmap                           Phase roadmap           All metadata (grouped by phase)
```

All routes are statically generated at build time. Filter state on `/explore` is client-side (URL query params, no server round-trip). The content set (113 items) is small enough for full client-side filtering.

---

## 3. Home Page Sections (top to bottom)

### 3.1 Navigation Bar
Items: `Home` · `Explore` · `Learning Paths` · `Roadmap` · `Search`
- Search opens an overlay or navigates to `/explore?q=` with focus on search input
- Mobile: hamburger menu

### 3.2 Hero Section
- Headline: "Engineering Excellence Portal" (configurable in `config/site.json`)
- Subheading: "The foundation for AI-accelerated development."
- Tag line: "Standards · Governance · Testing · Training · Tooling"
- CTAs: [Explore Content →] `/explore` · [View Roadmap →] `/roadmap`
- Phase progress bar: computed from metadata — count items where `status === "published"` vs total items, grouped by current active phase

### 3.3 Featured Content (max 3 cards)
- Source: items listed in `config/featured.json` (array of slugs, display order)
- Card: category badge, title, description (2-line clamp), role tags, date
- If fewer than 3 slugs in config, show what's available. If none, hide section.

### 3.4 Explore by Domain (5 cards)
- Source: `config/domains.json` — maps domain slugs to branch numbers
- Each card: domain name, description, branch list, dynamic item count, phase badge
- Click: navigates to `/explore?domain={slug}`

### 3.5 Browse by Category (14 internal + 1 external)
- Source: `config/categories.json` — defines all 14 categories with display names and order
- Each card: category display name, dynamic item count (from metadata)
- 15th card: "Design System" — external link to `NEXT_PUBLIC_RRDS_URL`, opens new tab, shows "External ↗" badge instead of count, visually distinct (teal accent border)
- Click (internal): navigates to `/explore?category={slug}`

### 3.6 Find Content for Your Role (10 cards)
- Source: `config/roles.json` — defines all 10 roles with display names
- Each card: "I am a" label, role title, dynamic item count, "View curated content →"
- Items tagged `all-roles` count toward every other role's total
- Click: navigates to `/explore?role={slug}`

### 3.7 Footer
- Text: "Engineering Excellence Portal — AI-Accelerated Development"
- Links: Strategy Deck (content link) · Interactive Mind Map (content link) · Design System ↗ (external)
- Subtext: "Powered by Spec-Driven Development (SDD) & Cursor AI"

---

## 4. Integration Contract (Claude ↔ Cursor)

This is the critical section. It defines exactly how content authored by Claude lands in the repo and gets picked up by the portal at build time.

### 4.1 Content Delivery Package

Every content item Claude creates ships as a **2-file commit**:

```
content/{directory}/{filename}.{ext}     ← The actual file (DOCX, PPTX, HTML, PNG)
metadata/{slug}.json                     ← The metadata registration file
```

Example commit for the API Standards document:
```
content/standards/api-standards.docx
metadata/B01-api-standards.json
```

The portal never reads content files at build time — it only reads `metadata/*.json`. Content files are served as static downloads via Next.js `public/` or a static file route.

### 4.2 Metadata JSON Schema

Every file in `metadata/` is a JSON file named `{slug}.json`. This is the canonical schema:

```typescript
// lib/types.ts

interface ContentItem {
  // === REQUIRED FIELDS (Claude must provide all of these) ===
  title: string;                    // Display title, e.g. "API Standards"
  slug: string;                     // Unique ID, pattern: B{NN}-{kebab-slug}, e.g. "B01-api-standards"
  description: string;              // 1-2 sentence summary for cards and search
  category: CategorySlug;           // Exactly one of the 14 category slugs
  roles: RoleSlug[];                // One or more role slugs
  branch: number;                   // Branch number 1-15
  phase: number;                    // Phase number 0-4 (0 = planning artifacts)
  format: "docx" | "pptx" | "html" | "png";
  file: string;                     // Relative path from repo root: "content/standards/api-standards.docx"
  status: "published" | "coming-soon";

  // === OPTIONAL FIELDS ===
  tags?: string[];                  // Free-form tags for search, e.g. ["api", "rest", "phase-1"]
  featured?: boolean;               // If true AND listed in featured.json, shows in Featured section
  date_published?: string;          // ISO date: "2026-04-01"
  date_updated?: string;            // ISO date: "2026-04-15"
  related?: string[];               // Array of related slugs: ["B01-api-standards-quickref"]
  source?: "engineering-platform" | "ai-sdlc-project";  // Origin project (for hybrid styling awareness)
}

// Enum types — must match config files exactly
type CategorySlug =
  | "knowledge-base"
  | "cheat-sheet"
  | "constitution"
  | "governance"
  | "sop"
  | "template"
  | "playbook"
  | "slides"
  | "interactive-slides"
  | "training-material"
  | "tool-guide"
  | "blog"
  | "diagram"
  | "assessment";

type RoleSlug =
  | "product-owner"
  | "business-analyst"
  | "developer"
  | "qa"
  | "architect"
  | "scrum-master"
  | "engineering-manager"
  | "release-manager"
  | "support"
  | "all-roles";
```

Example metadata file — `metadata/B01-api-standards.json`:
```json
{
  "title": "API Standards",
  "slug": "B01-api-standards",
  "description": "Organisation-level API design standards covering REST conventions, versioning, error responses, pagination, and authentication patterns.",
  "category": "knowledge-base",
  "roles": ["developer", "architect"],
  "branch": 1,
  "phase": 1,
  "format": "docx",
  "file": "content/standards/api-standards.docx",
  "status": "coming-soon",
  "tags": ["api", "rest", "standards"],
  "related": ["B01-api-standards-quickref"],
  "source": "engineering-platform"
}
```

Example metadata for existing reused content — `metadata/B07-train-cursor-handout.json`:
```json
{
  "title": "AI Tools Landscape — Training Handout",
  "slug": "B07-train-cursor-handout",
  "description": "Overview of AI-powered development tools: Cursor AI, GitHub Copilot, Figma Make, and ChatGPT — how each fits into the SDLC.",
  "category": "training-material",
  "roles": ["developer", "architect", "qa"],
  "branch": 7,
  "phase": 3,
  "format": "docx",
  "file": "content/training/F3_Handout_AI_Tools_Landscape.docx",
  "status": "published",
  "tags": ["cursor", "copilot", "ai-tools", "training"],
  "source": "ai-sdlc-project",
  "date_published": "2026-02-15"
}
```

### 4.3 Content Discovery at Build Time

```typescript
// lib/content.ts

import fs from "fs";
import path from "path";

const METADATA_DIR = path.join(process.cwd(), "metadata");

/**
 * Load all content metadata from metadata/*.json
 * Called at build time by getStaticProps / generateStaticParams
 */
export function getAllContent(): ContentItem[] {
  const files = fs.readdirSync(METADATA_DIR).filter(f => f.endsWith(".json"));
  return files.map(f => {
    const raw = fs.readFileSync(path.join(METADATA_DIR, f), "utf-8");
    return JSON.parse(raw) as ContentItem;
  });
}

/**
 * Get a single content item by slug
 */
export function getContentBySlug(slug: string): ContentItem | null {
  const filePath = path.join(METADATA_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as ContentItem;
}

/**
 * Generate static paths for /content/[slug]
 */
export function getContentSlugs(): string[] {
  return getAllContent().map(item => item.slug);
}

/**
 * Check if content file exists on disk (for published vs coming-soon validation)
 */
export function contentFileExists(item: ContentItem): boolean {
  return fs.existsSync(path.join(process.cwd(), item.file));
}
```

### 4.4 Content File Serving

Content files (DOCX, PPTX, PNG) are binary downloads. HTML files are embeddable. Two approaches:

**Option A (Recommended): Symlink `content/` into `public/`**
```bash
# In Dockerfile or build script
ln -s /app/content /app/public/content
```
Then files are served at `/content/standards/api-standards.docx` directly by Next.js static file serving. No API route needed.

**Option B: API route for downloads**
```typescript
// app/api/download/[...path]/route.ts
// Reads file from content/ and streams it with appropriate Content-Type
```

For HTML interactive slides, the content detail page renders them in an `<iframe>` with `src="/content/slides/{filename}.html"` and a "View Full Screen" button that opens the file directly in a new tab.

### 4.5 Coming-Soon Handling

A metadata file can exist with `"status": "coming-soon"` even when the content file does NOT yet exist on disk. The portal handles this:
- Item appears in all counts, grids, and filters with a "Coming Soon" badge
- Item appears in the content detail page with title, description, metadata — but no download button
- The `file` field is still set (it's the planned path) but the download button checks `contentFileExists()` before rendering

This means Claude can commit metadata-only as a "reservation" and add the content file later.

### 4.6 Build Pipeline

```
Claude authors content + metadata JSON
        ↓
Git commit to SDDPORTAL repo
        ↓
CI/CD triggers (or manual): npm run build
        ↓
Next.js static generation reads metadata/*.json + config/*.json
        ↓
Generates all static pages: home, explore, content/[slug], roadmap, learning-paths
        ↓
Docker build → deploy
        ↓
Portal serves static pages + content files
```

No runtime CMS. No database. No API for content management. The repo IS the CMS. A rebuild picks up any new `metadata/*.json` files and any new `content/` files automatically.

---

## 5. Config File Schemas

All config files live in `config/`. They are authored once by Cursor during scaffold and updated manually as needed.

### 5.1 `config/site.json`

```json
{
  "name": "Engineering Excellence Portal",
  "tagline": "The foundation for AI-accelerated development.",
  "description": "Standards, governance, testing, training, tooling — the engineering platform for AI-accelerated development.",
  "footer_text": "Engineering Excellence Portal — AI-Accelerated Development",
  "footer_subtext": "Powered by Spec-Driven Development (SDD) & Cursor AI"
}
```

### 5.2 `config/categories.json`

```json
[
  { "slug": "knowledge-base",      "name": "Knowledge Base",      "order": 1 },
  { "slug": "cheat-sheet",         "name": "Cheat Sheet",         "order": 2 },
  { "slug": "constitution",        "name": "Constitution",        "order": 3 },
  { "slug": "governance",          "name": "Governance",          "order": 4 },
  { "slug": "sop",                 "name": "SOP",                 "order": 5 },
  { "slug": "template",            "name": "Template",            "order": 6 },
  { "slug": "playbook",            "name": "Playbook",            "order": 7 },
  { "slug": "slides",              "name": "Slides",              "order": 8 },
  { "slug": "interactive-slides",  "name": "Interactive Slides",  "order": 9 },
  { "slug": "training-material",   "name": "Training Material",   "order": 10 },
  { "slug": "tool-guide",          "name": "Tool Guide",          "order": 11 },
  { "slug": "blog",                "name": "Blog",                "order": 12 },
  { "slug": "diagram",             "name": "Diagram / Asset",     "order": 13 },
  { "slug": "assessment",          "name": "Assessment",          "order": 14 }
]
```

### 5.3 `config/roles.json`

```json
[
  { "slug": "product-owner",       "name": "Product Owner",       "label": "I am a",  "order": 1 },
  { "slug": "business-analyst",    "name": "Business Analyst",    "label": "I am a",  "order": 2 },
  { "slug": "developer",           "name": "Developer",           "label": "I am a",  "order": 3 },
  { "slug": "qa",                  "name": "QA",                  "label": "I am a",  "order": 4 },
  { "slug": "architect",           "name": "Architect",           "label": "I am an", "order": 5 },
  { "slug": "scrum-master",        "name": "Scrum Master",        "label": "I am a",  "order": 6 },
  { "slug": "engineering-manager", "name": "Engineering Manager", "label": "I am an", "order": 7 },
  { "slug": "release-manager",     "name": "Release Manager",     "label": "I am a",  "order": 8 },
  { "slug": "support",             "name": "Support",             "label": "I am",    "order": 9 },
  { "slug": "all-roles",           "name": "Everyone",            "label": "",         "order": 99, "hidden": true }
]
```

Note: `all-roles` is a virtual role. Items tagged `all-roles` count toward every other role's total. The "Everyone" card is NOT displayed — `hidden: true`.

### 5.4 `config/domains.json`

```json
[
  {
    "slug": "standards-and-foundation",
    "name": "Standards & Foundation",
    "description": "8 cross-cutting organisation-level standards and quick reference cards",
    "branches": [1],
    "phase": 1,
    "color": "#0D9488"
  },
  {
    "slug": "governance-and-enforcement",
    "name": "Governance & Enforcement",
    "description": "Constitution, prompt rules, anti-patterns, CI gates, and enforcement",
    "branches": [2, 5],
    "phase": 1,
    "color": "#0D9488"
  },
  {
    "slug": "sdd-and-specifications",
    "name": "SDD & Specifications",
    "description": "SpecKit workflow, spec templates, SOPs, and test automation strategy",
    "branches": [15, 3, 8, 4],
    "phase": 2,
    "color": "#185FA5"
  },
  {
    "slug": "process-and-enablement",
    "name": "Process & Enablement",
    "description": "Training modules, role evolution, sprint ceremonies, and tooling setup",
    "branches": [6, 7, 9],
    "phase": 3,
    "color": "#534AB7"
  },
  {
    "slug": "scale-and-measure",
    "name": "Scale & Measure",
    "description": "Pilot selection, adoption, risk, cost models, KPIs, and change management",
    "branches": [10, 11, 12, 13, 14],
    "phase": 4,
    "color": "#BA7517"
  }
]
```

### 5.5 `config/phases.json`

```json
[
  { "number": 0, "name": "Planning & Architecture",         "timeline": "Complete",   "status": "complete" },
  { "number": 1, "name": "Foundation Standards",             "timeline": "Weeks 1-4",  "status": "active" },
  { "number": 2, "name": "Execution Framework",             "timeline": "Weeks 5-8",  "status": "upcoming" },
  { "number": 3, "name": "Enablement & Process",            "timeline": "Weeks 9-12", "status": "upcoming" },
  { "number": 4, "name": "Scale & Measure",                 "timeline": "Ongoing",    "status": "upcoming" }
]
```

### 5.6 `config/branches.json`

```json
[
  { "number": 1,  "name": "Organization-Level Standards",    "directory": "standards",    "phase": 1 },
  { "number": 2,  "name": "Governance Layer",                "directory": "governance",   "phase": 1 },
  { "number": 3,  "name": "Project/Product-Specific Standards", "directory": "templates", "phase": 2 },
  { "number": 4,  "name": "Test Automation Layer",           "directory": "testing",      "phase": 2 },
  { "number": 5,  "name": "Automated Enforcement (CI)",      "directory": "enforcement",  "phase": 1 },
  { "number": 6,  "name": "Process & Methodology Impact",    "directory": "process",      "phase": 3 },
  { "number": 7,  "name": "Training & Enablement",           "directory": "training",     "phase": 3 },
  { "number": 8,  "name": "Templates & SOPs",                "directory": "sops",         "phase": 2 },
  { "number": 9,  "name": "Tooling & Infrastructure",        "directory": "tooling",      "phase": 3 },
  { "number": 10, "name": "Scaling & Adoption",              "directory": "adoption",     "phase": 4 },
  { "number": 11, "name": "Risk & Mitigation",               "directory": "risk",         "phase": 4 },
  { "number": 12, "name": "Change Management",               "directory": "change-mgmt",  "phase": 4 },
  { "number": 13, "name": "Cost Framework",                  "directory": "cost",         "phase": 4 },
  { "number": 14, "name": "KPIs & Measurement",              "directory": "kpis",         "phase": 4 },
  { "number": 15, "name": "SpecKit & SDD Framework",         "directory": "sdd",          "phase": 2 }
]
```

### 5.7 `config/featured.json`

```json
{
  "slugs": [
    "B00-platform-strategy-deck",
    "B00-platform-mind-map",
    "B01-ui-design-system-playbook"
  ]
}
```

Array of slugs in display order. Max 3 rendered. Slugs must match existing metadata files.

### 5.8 `config/learning-paths.json`

```json
[
  {
    "role": "developer",
    "title": "Developer Onboarding Path",
    "description": "From standards awareness to AI-assisted coding proficiency.",
    "stages": [
      {
        "name": "Start here",
        "slugs": ["B15-sdd-overview", "B07-train-sdd-handout"]
      },
      {
        "name": "Core standards",
        "slugs": ["B01-api-standards", "B01-security-standards", "B01-ui-design-system-standard"]
      },
      {
        "name": "Deep dives",
        "slugs": ["B07-train-cursor-handout", "B07-train-prompts-handout", "B02-constitution"]
      }
    ]
  }
]
```

---

## 6. Computed Data (Build-Time Derivations)

The portal computes these at build time from metadata + config. These are NOT stored in metadata files — they are derived.

```typescript
// lib/computed.ts

interface ComputedCounts {
  byCategory: Record<CategorySlug, number>;   // { "knowledge-base": 24, "sop": 7, ... }
  byRole: Record<RoleSlug, number>;           // { "developer": 68, "architect": 45, ... }
  byPhase: Record<number, { total: number; published: number }>;
  byDomain: Record<string, number>;           // { "standards-and-foundation": 19, ... }
  byBranch: Record<number, number>;
  overall: { total: number; published: number };
}

/**
 * Compute all counts from metadata. Called once at build time.
 * Items with role "all-roles" contribute to every role count.
 */
export function computeCounts(items: ContentItem[]): ComputedCounts { ... }

/**
 * Resolve domain for a content item based on branch -> domain mapping.
 */
export function getDomain(branch: number, domains: DomainConfig[]): string | null { ... }
```

Role count logic: when an item has `roles: ["all-roles"]`, it adds 1 to every role's count EXCEPT `all-roles` itself (which is hidden). When an item has `roles: ["developer", "architect"]`, it adds 1 to developer and 1 to architect only.

---

## 7. Directory Structure

```
SDDPORTAL/
├── app/                              # Next.js App Router pages
│   ├── layout.tsx                    # Root layout: Navbar + Footer wrapper
│   ├── page.tsx                      # Home page (sections 3.2-3.7)
│   ├── explore/
│   │   └── page.tsx                  # Filterable content grid
│   ├── content/
│   │   └── [slug]/
│   │       └── page.tsx              # Content detail + download/embed
│   ├── learning-paths/
│   │   ├── page.tsx                  # Learning path index
│   │   └── [role]/
│   │       └── page.tsx              # Role-specific learning path
│   └── roadmap/
│       └── page.tsx                  # Phase roadmap with progress
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── SearchOverlay.tsx
│   ├── home/
│   │   ├── HeroSection.tsx           # Hero + phase progress bar
│   │   ├── FeaturedContent.tsx       # Max 3 cards from featured.json
│   │   ├── DomainExplorer.tsx        # 5 domain cards from domains.json
│   │   ├── CategoryGrid.tsx          # 14 categories + RRDS external card
│   │   └── RoleCards.tsx             # 10 role cards from roles.json
│   ├── explore/
│   │   ├── FilterPanel.tsx           # Multi-faceted filter sidebar/panel
│   │   ├── ContentGrid.tsx           # Responsive card grid
│   │   └── ContentCard.tsx           # Single content card
│   ├── content/
│   │   ├── ContentDetail.tsx         # Full metadata display
│   │   ├── DownloadButton.tsx        # Conditional on file existence
│   │   ├── HtmlEmbed.tsx             # iframe for HTML interactive slides
│   │   └── RelatedContent.tsx        # Up to 4 related items
│   └── shared/
│       ├── CategoryBadge.tsx
│       ├── RoleTags.tsx
│       ├── PhaseBadge.tsx
│       ├── FormatIcon.tsx
│       ├── StatusBadge.tsx           # "Published" | "Coming Soon"
│       ├── ProgressBar.tsx
│       └── ExternalLinkCard.tsx      # Card with external icon for RRDS
│
├── lib/
│   ├── types.ts                      # TypeScript interfaces (ContentItem, configs)
│   ├── content.ts                    # Metadata loading (getAllContent, getContentBySlug)
│   ├── computed.ts                   # Count computation (byCategory, byRole, byPhase)
│   ├── filters.ts                    # Client-side filter logic for /explore
│   └── search.ts                     # Client-side search (title, description, tags)
│
├── config/                           # Portal configuration (authored by Cursor, updated manually)
│   ├── site.json
│   ├── categories.json
│   ├── roles.json
│   ├── domains.json
│   ├── phases.json
│   ├── branches.json
│   ├── featured.json
│   └── learning-paths.json
│
├── metadata/                         # Content metadata (authored by Claude, one JSON per item)
│   ├── B00-platform-strategy-deck.json
│   ├── B00-platform-mind-map.json
│   ├── B01-ui-design-system-playbook.json
│   └── ...                           # One .json per content item (113+ files)
│
├── content/                          # Content files (authored by Claude, binary files)
│   ├── standards/                    # Branch 1
│   ├── governance/                   # Branch 2
│   ├── enforcement/                  # Branch 5
│   ├── sdd/                          # Branch 15
│   ├── templates/                    # Branch 3
│   ├── sops/                         # Branch 8
│   ├── testing/                      # Branch 4
│   ├── training/                     # Branch 7
│   ├── process/                      # Branch 6
│   ├── tooling/                      # Branch 9
│   ├── adoption/                     # Branch 10
│   ├── risk/                         # Branch 11
│   ├── change-mgmt/                  # Branch 12
│   ├── cost/                         # Branch 13
│   ├── kpis/                         # Branch 14
│   ├── slides/                       # Interactive HTML slides (all branches)
│   ├── diagrams/                     # Visual assets (HTML, PNG)
│   └── blog/                         # Blog/thought-leadership articles
│
├── public/
│   └── content -> ../content         # Symlink for static file serving
│
├── Dockerfile
├── docker-compose.yml
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## 8. Environment Variables

```bash
# .env.local (development) / Docker env (production)

NEXT_PUBLIC_RRDS_URL=http://10.254.14.53.ip.int:8080   # RRDS Design System site URL
NEXT_PUBLIC_SITE_NAME=Engineering Excellence Portal      # Override site.json if needed
```

---

## 9. Page-Level Requirements

### 9.1 Explore Page (`/explore`)

**Filters** (client-side, composable via URL query params):
- `category` — multi-select checkboxes
- `role` — multi-select checkboxes
- `phase` — single-select radio (1, 2, 3, 4, or All)
- `branch` — dropdown (1-15)
- `domain` — single-select (5 domains)
- `format` — multi-select (docx, pptx, html, png)
- `status` — toggle (Published / Coming Soon / All)
- `q` — free-text search across title, description, tags

**Sort options**: Newest First (default by date_published), Alphabetical (A-Z), Phase Order (phase then branch then title).

**Card display**: category badge, title, description (2-line clamp), role tags (first 3 + "+N"), format icon, status badge.

**Result count**: "Showing X of Y items"

**URL sync**: all filter state reflected in URL query params. Direct-linking to `/explore?role=developer&phase=1` works.

### 9.2 Content Detail Page (`/content/[slug]`)

**Layout**:
- Breadcrumb: Home > {Category Name} > {Title}
- Title (h1)
- Metadata row: category badge, phase badge, branch name, format icon, date, status
- Description paragraph
- Role tags (full list)
- Content tags
- Download button (if `status === "published"` AND file exists on disk)
- OR iframe embed (if `format === "html"`)
- Related content section (up to 4 items from same branch or matching tags)

**For HTML interactive slides** (`format === "html"`):
- Render `<iframe src="/content/{file_path}" style="width: 100%; min-height: 600px; border: none;">`
- "View Full Screen" button opens the HTML file in a new tab

**For DOCX/PPTX/PNG** (`format !== "html"`):
- Download button: `<a href="/content/{file_path}" download>`

### 9.3 Roadmap Page (`/roadmap`)

**Display**: 4 phase cards (plus Phase 0) in vertical timeline or horizontal stepper.

Each card:
- Phase number + name + timeline
- Status badge (complete / active / upcoming)
- Branch list (from branches.json filtered by phase)
- Progress: "X of Y items published" with progress bar
- Click: navigates to `/explore?phase={n}`

**Overall summary**: "X of 113 items published" with master progress bar at top.

### 9.4 Learning Paths (`/learning-paths`)

**Index**: list of paths from learning-paths.json. Each card shows role, title, description, item count.

**Role page** (`/learning-paths/[role]`): ordered list grouped by stage. Each item shows title, category badge, format icon, status badge. Coming-soon items show as greyed-out placeholders.

---

## 10. Edge Cases

| ID | Scenario | Behaviour |
|----|----------|-----------|
| EC-01 | Metadata exists, file does not | Show item with "Coming Soon" badge. No download button. Normal for unreleased items. |
| EC-02 | File exists, metadata does not | File is invisible to portal. Only metadata-registered items appear. |
| EC-03 | Empty category (0 items) | Card displays with "0 items". Clicking shows explore page with that filter (may show coming-soon items). |
| EC-04 | Featured slug points to non-existent metadata | Skip that slug silently. Do not crash. |
| EC-05 | Learning path references non-existent slug | Show placeholder "Content coming soon" instead of card. Do not break path. |
| EC-06 | Item tagged all-roles | Counts toward every role filter. The all-roles card is hidden from UI. |
| EC-07 | Search returns nothing | Show "No results found. Try broadening your search or removing filters." |
| EC-08 | RRDS URL unreachable | External card still renders and links. No health-check. |
| EC-09 | HTML slide in iframe | Min-height 600px. Sandbox: `allow-scripts allow-same-origin`. Full-screen button opens raw HTML in new tab. |
| EC-10 | Duplicate slugs | Build-time validation warns. Last-write wins. Log warning. |

---

## 11. Acceptance Criteria

### AC-01: Portal identity
- [ ] All references to "SDD Knowledge Portal" replaced with "Engineering Excellence Portal"
- [ ] Title, OG tags, nav, hero, footer all reflect new name

### AC-02: Navigation
- [ ] Nav: Home, Explore, Learning Paths, Roadmap, Search
- [ ] Mobile hamburger works
- [ ] All links route correctly

### AC-03: Home page sections (top to bottom)
- [ ] Hero with phase progress bar
- [ ] Featured (max 3, from config)
- [ ] Explore by Domain (5 cards, dynamic counts)
- [ ] Browse by Category (14 + 1 RRDS external)
- [ ] Find Content for Your Role (10 cards, dynamic counts, all-roles distributed)
- [ ] Footer with links

### AC-04: RRDS external card
- [ ] Shows "Design System" with "RRDS" subtitle and "External" badge
- [ ] Opens NEXT_PUBLIC_RRDS_URL in new tab
- [ ] Visually distinct from internal category cards

### AC-05: Content integration contract
- [ ] Portal discovers all metadata/*.json at build time
- [ ] Content files served from content/ via public symlink or static route
- [ ] coming-soon items display correctly (no download, badge visible)
- [ ] New metadata JSON + content file + rebuild = item appears on portal
- [ ] Metadata-only commit (no content file) = coming-soon item appears

### AC-06: Explore page
- [ ] All 8 filter dimensions work
- [ ] Filters compose via URL query params
- [ ] Direct URL linking works
- [ ] Sort works (newest, alphabetical, phase order)
- [ ] Result count displayed

### AC-07: Content detail page
- [ ] DOCX/PPTX/PNG: download works
- [ ] HTML: iframe embed renders, full-screen works
- [ ] Related content shows relevant items
- [ ] Breadcrumb works
- [ ] Coming-soon: no download, badge shown

### AC-08: Counts are derived
- [ ] Category, role, phase, domain counts all computed from metadata
- [ ] all-roles distribution works
- [ ] Adding/removing metadata changes counts on next build

### AC-09: Roadmap
- [ ] 4 phases display with correct branches
- [ ] Progress bars reflect published vs total
- [ ] Overall summary accurate

### AC-10: Responsive
- [ ] All pages: mobile (320px+), tablet, desktop
- [ ] No horizontal overflow
- [ ] Touch targets >= 44px

---

## 12. Out of Scope

- Content authoring (Claude's job)
- User authentication
- Content versioning UI (Git handles this)
- Analytics / tracking
- RRDS content duplication
- Comments or feedback
- Runtime CMS / admin
- Server-side content CRUD API

---

## 13. Revision History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-03-21 | Initial spec — portal UI skeleton |
| 2.0 | 2026-03-21 | Major revision for Cursor AI consumption — added integration contract (Section 4), TypeScript interfaces, exact config JSON schemas (Section 5), content discovery logic, build pipeline, environment variables, branch-to-directory mapping. Removed narrative prose. Structured for machine consumption. |
