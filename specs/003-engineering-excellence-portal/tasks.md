# Tasks: Engineering Excellence Portal

**Input**: Design documents from `C:\Users\610168492\ai\sddportal\specs\003-engineering-excellence-portal\`  
**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Tests**: Constitution and plan call for Vitest + Playwright/axe; a **small** set of targeted test tasks appears in **Polish** (no full TDD sections per story unless expanded later).

**Organization**: Phases follow user story priorities from [spec.md](./spec.md) (P1→P4).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no blocking dependency on incomplete sibling)
- **[Story]**: `[US1]`…`[US4]` on user-story phase tasks only

## Path Conventions

Single Next.js app: `C:\Users\610168492\ai\sddportal\src\`, repo-root `config\`, `metadata\`, `content\`, `public\`, `tests\`, Playwright under repo root per existing `package.json`.

---

## Phase 1: Setup (shared infrastructure)

**Purpose**: Environment documentation, config scaffold, static asset pipeline for `content/`.

- [x] T001 Update `C:\Users\610168492\ai\sddportal\.env.example` with `NEXT_PUBLIC_RRDS_URL`, `NEXT_PUBLIC_SITE_NAME`, and `BASE_PATH` per `specs\003-engineering-excellence-portal\quickstart.md`
- [x] T002 Create directory `C:\Users\610168492\ai\sddportal\config\` and add `site.json`, `categories.json`, `roles.json`, `domains.json`, `phases.json`, `branches.json`, `featured.json`, `learning-paths.json`, **`tags.json`** (controlled vocabulary per **FR-020**) per root `C:\Users\610168492\ai\sddportal\spec.md` §5 and [data-model.md](./data-model.md)
- [x] T003 [P] Add `C:\Users\610168492\ai\sddportal\scripts\sync-public-content.mjs` (or cross-platform script) to copy `content\` → `public\content\` before static export, and wire an npm script in `C:\Users\610168492\ai\sddportal\package.json` per [research.md](./research.md)

---

## Phase 2: Foundational (blocking prerequisites)

**Purpose**: Zod-validated JSON catalog + config loaders, derived counts, search index artifact, static path helpers. **No user story work until this phase completes.**

- [x] T004 Add Zod schema + inferred TypeScript types for `ContentItem` in `C:\Users\610168492\ai\sddportal\src\lib\schemas\content-item.ts` and re-export from `C:\Users\610168492\ai\sddportal\src\types\catalog.ts` per [data-model.md](./data-model.md)
- [x] T005 [P] Add Zod schemas for all `config\*.json` shapes (including **`tags.json`**) in `C:\Users\610168492\ai\sddportal\src\lib\schemas\config.ts`
- [x] T006 Implement `metadata\*.json` loader with validation, duplicate-slug **CI failure** (recommended), **`tags[]` membership checks against `config\tags.json` (FR-020 / fail build on unknown tag)**, and **warnings** for published items missing optional `author` in `C:\Users\610168492\ai\sddportal\src\lib\catalog\load-metadata.ts` per [metadata-content.md](./contracts/metadata-content.md)
- [x] T007 Implement config loader aggregating `C:\Users\610168492\ai\sddportal\config\` in `C:\Users\610168492\ai\sddportal\src\lib\catalog\load-config.ts`
- [x] T008 Implement `computeCounts()` for category, role (incl. `all-roles` expansion), phase, domain, branch, overall in `C:\Users\610168492\ai\sddportal\src\lib\catalog\computed-counts.ts` per FR-005/FR-006
- [x] T009 Add build-time Flexsearch index generation writing `C:\Users\610168492\ai\sddportal\public\_data\search-index.json` (and optional slim `catalog.json`) via `C:\Users\610168492\ai\sddportal\scripts\build-search-index.mjs` integrated into `C:\Users\610168492\ai\sddportal\package.json` scripts per [research.md](./research.md)
- [x] T010 Export `getContentSlugs()` / helpers for `generateStaticParams` in `C:\Users\610168492\ai\sddportal\src\lib\catalog\static-paths.ts` per [routes.md](./contracts/routes.md)

**Checkpoint**: Catalog and config readable at build time; counts and slugs available to pages.

---

## Phase 3: User Story 1 — Find and narrow the catalog (Priority: P1) — MVP

**Goal**: `/explore` with composable filters, sort, search, URL sync, empty state, &lt;1s updates for ≤~200 items (FR-009, FR-010, FR-018).

**Independent Test**: Apply each filter dimension and combinations on a golden fixture; copy URL and verify identical results; empty state when no matches ([spec.md](./spec.md) US1).

- [x] T011 [US1] Implement Explore query param encode/decode (category, role, phase, branch, domain, format, status, q, sort) in `C:\Users\610168492\ai\sddportal\src\lib\explore-url.ts` per [routes.md](./contracts/routes.md)
- [x] T012 [US1] Implement client-side filter + sort pipeline in `C:\Users\610168492\ai\sddportal\src\lib\explore-filters.ts` (extend `C:\Users\610168492\ai\sddportal\src\lib\filters.ts` if preferable) per FR-009/FR-010
- [x] T013 [P] [US1] Add `C:\Users\610168492\ai\sddportal\src\components\explore\ExploreFilterPanel.tsx` for all facet controls
- [x] T014 [P] [US1] Add `C:\Users\610168492\ai\sddportal\src\components\explore\ExploreContentCard.tsx` for grid cards (badges, format, status)
- [x] T015 [US1] Add `C:\Users\610168492\ai\sddportal\src\components\explore\ExploreContentGrid.tsx` composing cards + “Showing X of Y”
- [x] T016 [US1] Create `C:\Users\610168492\ai\sddportal\src\app\explore\page.tsx` and client orchestrator `C:\Users\610168492\ai\sddportal\src\app\explore\ExploreClient.tsx` wiring URL state, Flexsearch `q`, and filters
- [x] T017 [US1] Add zero-results UI `C:\Users\610168492\ai\sddportal\src\components\explore\ExploreEmpty.tsx` per US1 acceptance scenario 3

**Checkpoint**: MVP — Explore alone is demonstrable end-to-end.

---

## Phase 4: User Story 2 — Open an item and get the artifact (Priority: P2)

**Goal**: `/content/[slug]` with breadcrumb, metadata, download/embed rules, related items (max 4), coming-soon without broken download (FR-011).

**Independent Test**: Published + file exists vs coming-soon / missing file; HTML embed + full-screen; related links resolve ([spec.md](./spec.md) US2).

- [x] T018 [US2] Implement `getContentBySlug()` against JSON catalog in `C:\Users\610168492\ai\sddportal\src\lib\catalog\get-by-slug.ts`
- [x] T019 [US2] Refactor `C:\Users\610168492\ai\sddportal\src\app\content\[slug]\page.tsx` to use JSON metadata and new layout component `C:\Users\610168492\ai\sddportal\src\components\content\ContentDetail.tsx`
- [x] T020 [P] [US2] Add `C:\Users\610168492\ai\sddportal\src\components\content\DownloadButton.tsx` with publish + file-exists gating
- [x] T021 [P] [US2] Add `C:\Users\610168492\ai\sddportal\src\components\content\HtmlEmbed.tsx` plus full-page open control per spec
- [x] T022 [US2] Add related-item resolution (max 4) in `C:\Users\610168492\ai\sddportal\src\lib\catalog\related.ts` and integrate in `ContentDetail.tsx`

**Checkpoint**: Detail flows work independently of Home polish.

---

## Phase 5: User Story 3 — Home page entry points (Priority: P3)

**Goal**: Branded home with hero + phase progress, featured, domains, categories + RRDS card, roles, footer; responsive nav + search entry (FR-001–FR-003, FR-007, FR-008).

**Independent Test**: Section order, dynamic counts match `computeCounts`, RRDS opens `NEXT_PUBLIC_RRDS_URL` in new tab, featured skips bad slugs ([spec.md](./spec.md) US3).

- [x] T023 [P] [US3] Add `C:\Users\610168492\ai\sddportal\src\components\layout\SiteHeader.tsx` (nav: Home, Explore, Learning Paths, Roadmap, Search) and integrate in `C:\Users\610168492\ai\sddportal\src\app\layout.tsx`
- [x] T024 [P] [US3] Add responsive menu behavior (hamburger / compact) in `C:\Users\610168492\ai\sddportal\src\components\layout\SiteMobileNav.tsx` per FR-003
- [x] T025 [US3] Add `C:\Users\610168492\ai\sddportal\src\components\home\HeroSection.tsx` with phase progress from catalog and wire into `C:\Users\610168492\ai\sddportal\src\app\page.tsx`
- [x] T026 [P] [US3] Add `C:\Users\610168492\ai\sddportal\src\components\home\FeaturedContent.tsx` driven by `config\featured.json` (max 3, skip missing)
- [x] T027 [P] [US3] Add `C:\Users\610168492\ai\sddportal\src\components\home\DomainExplorer.tsx` (5 cards, dynamic counts)
- [x] T028 [P] [US3] Add `C:\Users\610168492\ai\sddportal\src\components\home\CategoryGrid.tsx` (14 internal + external RRDS card with distinct styling)
- [x] T029 [US3] Add `C:\Users\610168492\ai\sddportal\src\components\home\RoleCards.tsx` (10 visible roles, `all-roles` counting rules)
- [x] T030 [US3] Add `C:\Users\610168492\ai\sddportal\src\components\layout\SiteFooter.tsx` with spec links and RRDS; update `layout.tsx` to include it

**Checkpoint**: Home + Explore + Detail form a coherent beta.

---

## Phase 6: User Story 4 — Learning paths and roadmap (Priority: P4)

**Goal**: `/learning-paths`, `/learning-paths/[role]`, `/roadmap` per [routes.md](./contracts/routes.md) (FR-012, FR-013).

**Independent Test**: Missing path slugs show placeholders; roadmap numbers match published counts; phase links to Explore ([spec.md](./spec.md) US4).

- [x] T031 [US4] Implement `C:\Users\610168492\ai\sddportal\src\app\learning-paths\page.tsx` listing paths from `config\learning-paths.json`
- [x] T032 [US4] Implement `C:\Users\610168492\ai\sddportal\src\app\learning-paths\[role]\page.tsx` with staged lists + graceful missing slugs
- [x] T033 [US4] Implement `C:\Users\610168492\ai\sddportal\src\app\roadmap\page.tsx` with per-phase progress and links to `/explore?phase=`

**Checkpoint**: All four user stories are independently testable routes.

---

## Phase 7: Polish & cross-cutting concerns

**Purpose**: Legacy route handling, targeted automated checks, Docker/static export hardening, docs.

- [x] T034 [P] Add redirect or replacement strategy from legacy `C:\Users\610168492\ai\sddportal\src\app\browse\page.tsx` (and related routes) to `/explore` per [routes.md](./contracts/routes.md)
- [x] T035 [P] Add Vitest tests for Explore URL round-trip in `C:\Users\610168492\ai\sddportal\tests\explore-url.test.ts` (maps to SC-003)
- [x] T036 [P] Add Vitest tests for `computeCounts` golden fixture in `C:\Users\610168492\ai\sddportal\tests\computed-counts.test.ts` (maps to SC-005)
- [x] T037 Add Playwright spec `C:\Users\610168492\ai\sddportal\tests\e2e\explore.spec.ts` for filter + timing smoke on Chromium + MS Edge projects (FR-019, SC-010)
- [x] T038 Add Playwright + `@axe-core/playwright` spec `C:\Users\610168492\ai\sddportal\tests\e2e\a11y.spec.ts` for Home, Explore, content detail, learning paths, roadmap (SC-008)
- [x] T039 Update `C:\Users\610168492\ai\sddportal\README.md` to reference `specs\003-engineering-excellence-portal\quickstart.md`, internal-only posture (FR-015), and env vars
- [x] T040 Update `C:\Users\610168492\ai\sddportal\Dockerfile` to run content sync / `public\content` population before `npm run build` per [metadata-content.md](./contracts/metadata-content.md)
- [x] T041 [P] Add golden **metadata + config** fixtures under `C:\Users\610168492\ai\sddportal\tests\fixtures\engineering-excellence\` (include valid `tags` ids) for automated tests per **SC-002** / **FR-009**
- [x] T042 [P] Add `C:\Users\610168492\ai\sddportal\tests\explore-filters.test.ts` asserting **each filter dimension** and representative combinations match expected slugs (maps to **SC-002**)
- [x] T043 Add `C:\Users\610168492\ai\sddportal\tests\e2e\responsive.spec.ts` using Playwright viewports **≥320px** and checks for **44px** minimum touch targets on primary nav/actions (maps to **SC-006**)
- [x] T044 Add `C:\Users\610168492\ai\sddportal\docs\release-acceptance.md` template covering **SC-007**, **SC-009**, **SC-011** (internal-only, English-only, browser matrix sign-off) and pointers to axe/usability evidence
- [x] T045 Add `C:\Users\610168492\ai\sddportal\docs\sc-test-matrix.md` mapping **SC-001–SC-011** and key **FR** to **test file**, **Playwright spec**, or **human-attested checklist** row (constitution v1.1.0 Principle II)

---

## Dependencies & execution order

### Phase dependencies

| Phase | Depends on | Notes |
| ----- | ---------- | ----- |
| 1 Setup | — | Start immediately |
| 2 Foundational | Phase 1 | **Blocks** all user stories |
| 3 US1 | Phase 2 | **MVP** scope |
| 4 US2 | Phase 2 | Can parallel with US1 after T018 if loaders stable |
| 5 US3 | Phase 2 | Uses `computeCounts` + config from Phase 2 |
| 6 US4 | Phase 2 | Uses same loaders |
| 7 Polish | US1–US4 desired done | Can start some tasks (e.g. T035) after Phase 2 |

### User story dependencies

- **US1**: No dependency on US2–US4 beyond Foundational.
- **US2**: Needs slug list + metadata (Phase 2); weak dependency on US1 (deep links from Explore desirable but not required for independent page test).
- **US3**: Independent of US4; benefits from Explore route existing for CTA links.
- **US4**: Independent; links to Explore.

### Within-story dependency hints

- **US1**: T011 → T012 → T016; T013–T015 parallel before T016; T017 after grid exists.
- **US2**: T018 → T019 → T022; T020–T021 parallel before integrating in T019.

---

## Parallel examples

### After Phase 2 (US1)

```text
Parallel: T013 ExploreFilterPanel.tsx, T014 ExploreContentCard.tsx (after T011–T012 contracts are stable)
```

### After Phase 2 (US2)

```text
Parallel: T020 DownloadButton.tsx, T021 HtmlEmbed.tsx
```

### After Phase 2 (US3)

```text
Parallel: T023 SiteHeader.tsx, T024 SiteMobileNav.tsx, T026 FeaturedContent.tsx, T027 DomainExplorer.tsx, T028 CategoryGrid.tsx
```

### Polish

```text
Parallel: T034 browse redirect, T035 explore-url tests, T036 computed-counts tests
```

---

## Implementation strategy

### MVP first (US1 only)

1. Complete Phase 1 + Phase 2  
2. Complete Phase 3 (US1)  
3. **Stop** — demo Explore-only MVP (P1)

### Incremental delivery

1. Add US2 (detail + downloads)  
2. Add US3 (home entry points)  
3. Add US4 (learning paths + roadmap)  
4. Polish phase for CI, Docker, a11y, legacy redirects

### Parallel team (after Phase 2)

- Developer A: US1 (Explore)  
- Developer B: US2 (Content detail)  
- Developer C: US3 + US4 (marketing surfaces + roadmap)  
Merge conflicts: minimize by owning disjoint directories (`explore\` vs `content\` vs `home\`).

---

## Task summary

| Metric | Value |
| ------ | ----- |
| **Total tasks** | **45** |
| **Phase 1** | 3 |
| **Phase 2** | 7 |
| **US1** | 7 |
| **US2** | 5 |
| **US3** | 8 |
| **US4** | 3 |
| **Polish** | 12 |

**Suggested MVP scope**: Phases **1 + 2 + 3** (tasks **T001–T017**); complete **T041–T045** before declaring release-ready against constitution **1.1.0**.

**Format validation**: Task lines use `- [x] Tnnn …` when complete (or `- [ ]` when pending), with explicit Windows paths under `C:\Users\610168492\ai\sddportal\`; `[P]` and `[USn]` markers applied per rules.

---

## Notes

- Migrate off `C:\Users\610168492\ai\sddportal\src\lib\content.ts` Markdown path incrementally; keep build green or feature-flag until JSON metadata coverage is sufficient.
- Align naming with **Engineering Excellence Portal** (FR-001) in `layout.tsx` metadata and visible chrome.
- Do not commit secrets; use `.env.local` (gitignored) for overrides.
