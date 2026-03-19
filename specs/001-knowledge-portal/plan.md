# Implementation Plan: SDD Knowledge Portal

**Branch**: `001-knowledge-portal` | **Date**: 2026-03-19 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-knowledge-portal/spec.md`

## Summary

Build an internal read-only knowledge portal for Spec-Driven
Development (SDD) and AI-Accelerated SDLC adoption. The portal is a
statically-generated Next.js application that renders Markdown content
with YAML frontmatter into a card-based browsing experience with
client-side search and faceted filtering. Content is managed via Git,
built into a Docker image, and served by Nginx on an internal Ubuntu
server.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 20+
**Primary Dependencies**: Next.js 14+ (App Router, static export), React 18, Tailwind CSS 3, Flexsearch, gray-matter, remark, rehype, Zod
**Storage**: Filesystem (Markdown files + JSON metadata); no database
**Testing**: Vitest (unit), React Testing Library (component), Playwright (E2E)
**Target Platform**: Docker container (Nginx Alpine) on Ubuntu 22.04+
**Project Type**: Static web application (SSG)
**Performance Goals**: <2s initial page load, <300ms navigation, <1s search results
**Constraints**: No runtime server; all content baked at build time; <50MB Docker image; no external dependencies at runtime
**Scale/Scope**: 500+ content items, ~10 pages/views, 9 roles, 7 tools, 11 content types

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| I. Code Quality | PASS | TypeScript with ESLint + Prettier configured. All config via env vars. No hardcoded values. |
| II. Testing Discipline | PASS | Vitest (unit) + React Testing Library (component) + Playwright (E2E). Each acceptance scenario maps to a test. Deterministic — no network/time deps. |
| III. UX Consistency | PASS | Tailwind design tokens + shared component library (Card, FilterChip, Breadcrumb, Pagination). Consistent navigation: top bar, breadcrumbs, role cards across all views. |
| IV. Performance | PASS | Static export (pre-rendered at build). Nginx serves static files. Minimal deps (Flexsearch ~6KB, Tailwind purged). <2s load target. Bundle analysis in CI. |
| V. Simplicity | PASS | No backend server, no database, no CMS, no auth. Single project structure. MVP scope explicitly bounded. |
| VI. Content Discoverability | PASS | Mandatory frontmatter schema (Zod-validated). Controlled vocabularies in JSON. Full-text search + faceted filters. Build-time validation blocks malformed content. |
| VII. Deployment | PASS | Multi-stage Dockerfile (Node build → Nginx Alpine). Docker Compose for local dev. Env vars for PORT/BASE_PATH. `.env.example` documented. |

**Gate result: ALL PASS** — no violations, no complexity tracking needed.

## Project Structure

### Documentation (this feature)

```text
specs/001-knowledge-portal/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   └── routes.md        # Page routes and URL contracts
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── app/                      # Next.js App Router
│   ├── layout.tsx            # Root layout (nav bar, footer)
│   ├── page.tsx              # Home page
│   ├── browse/
│   │   └── page.tsx          # Browse all with search + filters
│   ├── category/
│   │   └── [contentType]/
│   │       └── page.tsx      # Category view
│   ├── role/
│   │   └── [roleId]/
│   │       └── page.tsx      # Role-based view
│   ├── content/
│   │   └── [slug]/
│   │       └── page.tsx      # Content detail page
│   └── learning-paths/
│       ├── page.tsx          # Learning paths index
│       └── [pathName]/
│           └── page.tsx      # Learning path view
├── components/               # Shared UI components
│   ├── Card.tsx              # Content card
│   ├── CardGrid.tsx          # Paginated card grid
│   ├── SearchBar.tsx         # Search input
│   ├── FilterPanel.tsx       # Faceted filter sidebar/panel
│   ├── FilterChip.tsx        # Removable filter chip
│   ├── Breadcrumb.tsx        # Navigation breadcrumb
│   ├── Pagination.tsx        # Page navigation controls
│   ├── RoleCard.tsx          # Role entry point card
│   ├── CategoryCard.tsx      # Content type category card
│   ├── FeaturedSection.tsx   # Featured content grid
│   ├── LearningPathNav.tsx   # Prev/next within learning path
│   ├── MarkdownRenderer.tsx  # Rendered Markdown content
│   └── EmptyState.tsx        # No results / no content state
├── lib/                      # Core logic
│   ├── content.ts            # Load & parse Markdown files
│   ├── search.ts             # Flexsearch index build & query
│   ├── validation.ts         # Zod schema + build-time validation
│   ├── filters.ts            # Filter logic (AND/OR)
│   ├── vocabularies.ts       # Load controlled vocabularies
│   └── url-state.ts          # Sync filters/search with URL params
└── types/                    # TypeScript type definitions
    ├── content.ts            # ContentItem, LearningPath types
    └── vocabularies.ts       # Vocabulary entry types

content/                      # Markdown content (see spec)
  home-intro.md
  training/
  knowledge-base/
  sops/
  cheat-sheets/
  constitutions/
  templates/
  tool-guides/
  playbooks/
  blogs/
  slides/

public/                       # Static assets
  images/
  assets/
  thumbnails/

metadata/                     # Controlled vocabularies
  tags.json
  roles.json
  tools.json
  learning-paths.json

tests/
├── unit/                     # Vitest unit tests
│   ├── content.test.ts       # Content loading & parsing
│   ├── validation.test.ts    # Schema validation
│   ├── filters.test.ts       # Filter logic
│   └── search.test.ts        # Search indexing & query
├── integration/              # React Testing Library
│   ├── Card.test.tsx         # Card rendering
│   ├── FilterPanel.test.tsx  # Filter interactions
│   ├── SearchBar.test.tsx    # Search behavior
│   └── Pagination.test.tsx   # Pagination behavior
└── e2e/                      # Playwright
    ├── home.spec.ts          # Home page rendering
    ├── browse.spec.ts        # Browse, search, filter flows
    ├── content-detail.spec.ts # Content detail page
    ├── role-view.spec.ts     # Role-based entry points
    └── learning-path.spec.ts # Learning path navigation

Dockerfile                    # Multi-stage: Node build → Nginx Alpine
docker-compose.yml            # Local development
.env.example                  # Documented environment variables
next.config.ts                # Static export configuration
tailwind.config.ts            # Design tokens
tsconfig.json
package.json
vitest.config.ts
playwright.config.ts
```

**Structure Decision**: Single project (no backend/frontend split).
Next.js serves as both the build tool and the page framework. The
output is purely static files served by Nginx. This is the simplest
architecture that satisfies all requirements (Constitution V).

## Complexity Tracking

> No violations found — all constitution gates pass. No entries needed.
