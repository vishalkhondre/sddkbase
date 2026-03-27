# Research: Engineering Excellence Portal

**Branch**: `003-engineering-excellence-portal`  
**Date**: 2026-03-21

## Static site platform

**Decision**: Keep **Next.js 14 App Router** with **`output: 'export'`** (`next.config.mjs`).

**Rationale**: Matches existing codebase, satisfies constitution **IV** (prerender static content), ships as static files inside nginx-style Docker image, no Node server in production.

**Alternatives considered**:

- **VitePress / Nuxt content**: Would discard existing React components and test setup.
- **SPA only**: Worse SEO and first paint for large catalogs; more client bootstrap.

## Catalog source of truth

**Decision**: **One JSON file per item** under `metadata/{slug}.json` with fields per feature spec / root `spec.md`; validate with **Zod** at build time; **skip invalid files with logged errors** (or fail CI via strict mode flag).

**Rationale**: Spec’s Claude ↔ Cursor integration contract; enables `coming-soon` without file on disk; binary formats stay in `content/`.

**Alternatives considered**:

- **Markdown-only** (current `src/lib/content.ts`): Does not model DOCX/PPTX/png catalog or `coming-soon` reservations cleanly.
- **Single aggregate JSON**: Merge conflicts at scale for parallel content authors.

## Serving `content/` files

**Decision**: At build or Docker image build, ensure `content/` is available under **`public/content`** via **symlink on Linux** in Dockerfile or **recursive copy** in Windows-friendly `npm run` script — spec Option A vs B; **prefer copy in CI** for Windows dev parity unless symlink proven stable.

**Rationale**: Static export cannot stream from arbitrary paths; URLs like `/content/standards/foo.docx` must resolve from `out/`.

**Alternatives considered**:

- **API route**: Incompatible with pure static export without a server.

## Client-side search

**Decision**: **Flexsearch** — build step emits compact index JSON from catalog titles/descriptions/tags; Explore `q` uses same index (aligned with existing `package.json`).

**Rationale**: Already a dependency; fast for &lt;200 docs; no network.

**Alternatives considered**:

- **MiniSearch**: Similar; migration cost for marginal gain.
- **Browser-native only**: Too weak for fuzzy multi-field search.

## URL state for Explore

**Decision**: Encode facets in **query string** (`category`, `role`, `phase`, `branch`, `domain`, `format`, `status`, `q`, `sort`) with **`useSearchParams`** + small parser helpers (extend existing `src/lib/url-state.ts` patterns).

**Rationale**: FR-009 shareable URLs; static pages remain single route `/explore`.

**Alternatives considered**:

- **Hash-only state**: Not shareable across channels as cleanly.

## Routing rename vs legacy

**Decision**: Introduce canonical routes per spec: **`/explore`**, **`/learning-paths/[role]`**, **`/roadmap`**. Keep **301-style redirects** or `next.config` `redirects` **only if** `next export` supports redirects (static **meta refresh** or hosting-level redirect for `/browse` → `/explore`) — exact mechanism in implementation tasks.

**Rationale**: Spec and stakeholder language use Explore/Roadmap; reduces confusion with 001 route names.

## Accessibility tooling

**Decision**: **@axe-core/playwright** on Home, Explore, detail, learning paths, roadmap in **Edge + Chromium** project; manual spot-check keyboard traps on filter panel.

**Rationale**: FR-016 / SC-008; FR-019 limits browser matrix.

## Internationalization

**Decision**: **None** — English-only strings in code; no `next-intl` (FR-017).

## Metadata / constitution (author, tags)

**Decision**: Optional **`author`**, **`date_published`**, **`date_updated`** in Zod; **warn** on published without author. **`tags[]`**: when present, each value MUST exist in **`config/tags.json`** (**FR-020**); unknown tag **fails** the build in CI.

**Rationale**: Aligns with constitution VI controlled vocabulary; feature spec updated with FR-020 (remediation 2026-03-21).
