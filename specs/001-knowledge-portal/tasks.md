# Tasks: SDD Knowledge Portal

**Input**: Design documents from `/specs/001-knowledge-portal/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Included per Constitution Principle II (Testing Discipline). Unit tests via Vitest, component tests via React Testing Library, E2E tests via Playwright.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- Content files in `content/`, static assets in `public/`, vocabularies in `metadata/`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization, tooling, and base configuration

- [x] T001 Initialize Next.js 14+ project with TypeScript and App Router in project root (package.json, tsconfig.json, next.config.ts with `output: 'export'`)
- [x] T002 [P] Install and configure Tailwind CSS with design tokens in tailwind.config.ts
- [x] T003 [P] Configure ESLint and Prettier with TypeScript rules in .eslintrc.json and .prettierrc
- [x] T004 [P] Configure Vitest in vitest.config.ts and Playwright in playwright.config.ts
- [x] T005 [P] Create .env.example documenting PORT and BASE_PATH environment variables
- [x] T006 [P] Create Dockerfile (multi-stage: Node.js build → Nginx Alpine) and docker-compose.yml
- [x] T007 [P] Create Nginx config template with envsubst for PORT and BASE_PATH in docker/nginx.conf.template
- [x] T008 Create content directory structure: content/{training,knowledge-base,sops,cheat-sheets,constitutions,templates,tool-guides,playbooks,blogs,slides}/ and content/home-intro.md
- [x] T009 [P] Create metadata directory with initial vocabulary files: metadata/tags.json, metadata/roles.json, metadata/tools.json, metadata/learning-paths.json
- [x] T010 [P] Create public directory structure: public/images/, public/assets/, public/thumbnails/

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core libraries, types, and shared components that ALL user stories depend on

**CRITICAL**: No user story work can begin until this phase is complete

### Types and Schemas

- [x] T011 [P] Define TypeScript types for ContentItem, LearningPath, and VocabularyEntry in src/types/content.ts and src/types/vocabularies.ts
- [x] T012 [P] Implement Zod validation schemas for content frontmatter in src/lib/validation.ts (required fields, optional fields, controlled vocabulary checks with warn-on-unknown)

### Core Libraries

- [x] T013 Implement content loading library in src/lib/content.ts (read Markdown files from content/ directory, parse frontmatter with gray-matter, render Markdown to HTML with remark/rehype, derive slug from filename, filter by status=published, sort by lastUpdated descending)
- [x] T014 [P] Implement vocabulary loading in src/lib/vocabularies.ts (read and parse metadata/tags.json, roles.json, tools.json)
- [x] T015 Implement build-time content validation in src/lib/validation.ts (validate all content items against Zod schema, detect duplicate slugs and fail build, warn on unknown vocabulary values, warn on missing referenced images, exclude draft/malformed items with logged warnings)
- [x] T016 Implement Flexsearch index generation in src/lib/search.ts (build index from published content items covering title, summary, body text, tags; export as static JSON at build time to public/_data/search-index.json)
- [x] T017 [P] Implement filter logic in src/lib/filters.ts (AND across facet categories, OR within same category; filter by role, tool, contentType, journeyStage, tag)
- [x] T018 [P] Implement URL state management in src/lib/url-state.ts (sync search query, active filters, and page number with URL query parameters; parse and serialize)

### Shared UI Components

- [x] T019 [P] Create Card component in src/components/Card.tsx (display title, summary, tags, contentType badge, role badges, lastUpdated date, optional thumbnail)
- [x] T020 [P] Create CardGrid component in src/components/CardGrid.tsx (render array of Card components in responsive grid layout)
- [x] T021 [P] Create Pagination component in src/components/Pagination.tsx (previous, next, page numbers; sync with URL page parameter)
- [x] T022 [P] Create Breadcrumb component in src/components/Breadcrumb.tsx (Home > Category > Item trail with links)
- [x] T023 [P] Create FilterChip component in src/components/FilterChip.tsx (removable pill/chip for active filters)
- [x] T024 [P] Create EmptyState component in src/components/EmptyState.tsx ("No results found" and "No content published yet" variants with guidance text)
- [x] T025 [P] Create MarkdownRenderer component in src/components/MarkdownRenderer.tsx (render pre-compiled HTML content with proper styling, sanitize embedded HTML)

### Layout

- [x] T026 Create root layout in src/app/layout.tsx (top navigation bar with site title, search bar placeholder, nav links: Home, Browse All, Learning Paths; footer; Tailwind base styles)

### Unit Tests for Foundational Libraries

- [x] T027 [P] Write unit tests for content loading in tests/unit/content.test.ts (test frontmatter parsing, slug derivation from filename, draft exclusion, sort order by lastUpdated)
- [x] T028 [P] Write unit tests for validation in tests/unit/validation.test.ts (test required field checks, duplicate slug detection, unknown vocabulary warning, malformed frontmatter exclusion)
- [x] T029 [P] Write unit tests for filter logic in tests/unit/filters.test.ts (test AND across categories, OR within category, empty filter returns all, single filter, combined filters)
- [x] T030 [P] Write unit tests for search in tests/unit/search.test.ts (test index generation, keyword search across title/summary/body/tags, empty query, special character handling)

**Checkpoint**: Foundation ready — all types, libraries, components, and layout are in place. User story implementation can now begin.

---

## Phase 3: User Story 1 — Browse and Discover Content (Priority: P1) MVP

**Goal**: Users can visit the home page, browse content by category, and view full content detail pages.

**Independent Test**: Load the home page, click a category card, view the card listing, click a card to open a content detail page with rendered Markdown, images, attachments, and breadcrumbs.

### Sample Content

- [x] T031 [P] [US1] Create sample content files for testing: at least 3 published items across different content types in content/training/, content/sops/, content/blogs/ with valid frontmatter and Markdown body
- [x] T032 [P] [US1] Create home-intro.md content in content/home-intro.md with SDD introduction text

### Implementation

- [x] T033 [P] [US1] Create CategoryCard component in src/components/CategoryCard.tsx (card displaying content type name, icon/visual, item count; links to /category/[contentType])
- [x] T034 [P] [US1] Create RoleCard component in src/components/RoleCard.tsx (card displaying "I am a [Role]" text; links to /role/[roleId])
- [x] T035 [US1] Implement Home page in src/app/page.tsx (render home-intro.md content, category cards for each content type with item counts, role-based entry point cards for each role)
- [x] T036 [US1] Implement Category view page in src/app/category/[contentType]/page.tsx (load all published content items filtered by contentType, display as paginated CardGrid sorted by lastUpdated descending, breadcrumb: Home > [Category Name])
- [x] T037 [US1] Implement Content detail page in src/app/content/[slug]/page.tsx (load content item by slug, render Markdown body via MarkdownRenderer, display metadata bar with author/date/type/roles/tools, display tags as clickable chips linking to /browse?tag=[tagId], render inline images, display attachment download links, display related content cards from relatedSlugs, breadcrumb: Home > [Category] > [Title])
- [x] T038 [US1] Generate static params for all content detail pages in src/app/content/[slug]/page.tsx (generateStaticParams from all published slugs)
- [x] T039 [US1] Generate static params for all category pages in src/app/category/[contentType]/page.tsx (generateStaticParams from content type vocabulary)

### Tests

- [x] T040 [P] [US1] Write component test for Card rendering in tests/integration/Card.test.tsx (verify title, summary, tags, contentType, roles, lastUpdated display)
- [x] T041 [P] [US1] Write component test for CategoryCard in tests/integration/CategoryCard.test.tsx (verify name, item count, link to category page)
- [x] T042 [US1] Write E2E test for browse and discover flow in tests/e2e/home.spec.ts (navigate to home page, verify intro section rendered, verify category cards displayed, click category card, verify card listing, click content card, verify detail page with body/metadata/breadcrumbs)

**Checkpoint**: User Story 1 is fully functional. Users can browse content by category and read full articles. This is the MVP.

---

## Phase 4: User Story 2 — Search and Filter Content (Priority: P2)

**Goal**: Users can search by keyword and filter by role, tool, content type, journey stage, and tag with live-updating results.

**Independent Test**: Type a keyword in the search bar, verify matching results appear. Apply filters across categories, verify AND/OR logic. Clear filters, verify full listing restored. Verify "No results found" empty state.

### Implementation

- [x] T043 [P] [US2] Create SearchBar component in src/components/SearchBar.tsx (text input with search icon, debounced onChange handler, clear button)
- [x] T044 [P] [US2] Create FilterPanel component in src/components/FilterPanel.tsx (collapsible facet groups for role, tool, contentType, journeyStage, tag; checkboxes within each group; "Clear All" button; display active filters as FilterChips above results)
- [x] T045 [US2] Implement Browse page in src/app/browse/page.tsx (load all published content items, render SearchBar and FilterPanel, apply client-side search via Flexsearch index, apply filter logic from src/lib/filters.ts, display results as paginated CardGrid, sync all state with URL via src/lib/url-state.ts, display EmptyState when no results match)
- [x] T046 [US2] Generate static data files at build time: public/_data/content-index.json (all published item metadata without body), public/_data/vocabularies.json (combined roles/tools/tags/types for filter UI), public/_data/search-index.json (Flexsearch index)
- [x] T047 [US2] Update root layout nav bar in src/app/layout.tsx to wire search bar to /browse?q=[query] navigation

### Tests

- [x] T048 [P] [US2] Write component test for SearchBar in tests/integration/SearchBar.test.tsx (verify input, debounce, clear button)
- [x] T049 [P] [US2] Write component test for FilterPanel in tests/integration/FilterPanel.test.tsx (verify facet rendering, checkbox toggle, clear all, active filter chips)
- [x] T050 [US2] Write E2E test for search and filter flow in tests/e2e/browse.spec.ts (search by keyword → results update, apply role filter → results narrow, apply cross-category filters → AND logic, apply same-category filters → OR logic, clear all → full listing, no results → empty state message, verify URL updates with filters/search/page)

**Checkpoint**: Users can search and filter content with live results. URL state supports bookmarking and sharing.

---

## Phase 5: User Story 3 — Role-Based Entry Points (Priority: P3)

**Goal**: Users click a role card on the home page and see all content for that role, grouped by content type.

**Independent Test**: Click "I am a Developer" on the home page, verify page shows only Developer-tagged content organized by content type sections. Verify empty role shows "no content" message.

### Implementation

- [x] T051 [US3] Implement Role view page in src/app/role/[roleId]/page.tsx (load all published content items filtered by role, group by contentType, render each group as a section heading with CardGrid, breadcrumb: Home > [Role Label], display EmptyState if no content tagged for this role)
- [x] T052 [US3] Generate static params for all role pages in src/app/role/[roleId]/page.tsx (generateStaticParams from roles vocabulary)

### Tests

- [x] T053 [US3] Write E2E test for role-based entry in tests/e2e/role-view.spec.ts (click role card on home page, verify filtered content grouped by type, verify empty role message)

**Checkpoint**: Role-based entry points are functional. Users can discover content curated for their role.

---

## Phase 6: User Story 4 — Featured Content and Learning Paths (Priority: P4)

**Goal**: Home page displays featured content. Users can follow curated learning paths with ordered content and prev/next navigation.

**Independent Test**: Verify featured items appear on home page. Click a learning path, verify ordered content list with position indicator and prev/next navigation.

### Sample Content

- [x] T054 [P] [US4] Create sample learning path definition in metadata/learning-paths.json with 3+ ordered content slugs referencing existing sample content
- [x] T055 [P] [US4] Mark 2-3 existing sample content items as `featured: true` in their frontmatter

### Implementation

- [x] T056 [P] [US4] Create FeaturedSection component in src/components/FeaturedSection.tsx (grid of featured content cards, displayed prominently above category cards on home page)
- [x] T057 [P] [US4] Create LearningPathNav component in src/components/LearningPathNav.tsx (prev/next links with path name and position indicator: "Step 2 of 5")
- [x] T058 [US4] Update Home page in src/app/page.tsx to render FeaturedSection above category cards (load items where featured=true)
- [x] T059 [US4] Implement Learning paths index page in src/app/learning-paths/page.tsx (load learning path definitions from metadata/learning-paths.json, display each path as a card with name, description, item count)
- [x] T060 [US4] Implement Learning path detail page in src/app/learning-paths/[pathName]/page.tsx (load path definition, resolve content slugs to items, display ordered list of content cards, show current position, render LearningPathNav for each item with prev/next)
- [x] T061 [US4] Generate static params for learning path pages in src/app/learning-paths/[pathName]/page.tsx (generateStaticParams from learning-paths.json)
- [x] T062 [US4] Update Content detail page in src/app/content/[slug]/page.tsx to show LearningPathNav when the item belongs to a learning path

### Tests

- [x] T063 [US4] Write E2E test for featured content and learning paths in tests/e2e/learning-path.spec.ts (verify featured section on home page, navigate to learning paths index, click a path, verify ordered items with position, navigate prev/next)

**Checkpoint**: Featured content highlights and learning paths are functional. Portal now serves as a structured learning system.

---

## Phase 7: User Story 5 — Static Asset Hosting (Priority: P5)

**Goal**: Portal serves PNG images, diagrams, slide previews, and downloadable files. Assets browsable as a content category.

**Independent Test**: Navigate to "Slides" or "PNG / Diagrams" category, verify cards with thumbnail previews, verify download links work.

### Sample Content

- [x] T064 [P] [US5] Add sample PNG/diagram assets to public/images/ and public/assets/ (at least 2 images, 1 downloadable file)
- [x] T065 [P] [US5] Create sample content items of type "diagram-asset" and "slides" in content/slides/ with thumbnail and attachments frontmatter referencing sample assets

### Implementation

- [x] T066 [US5] Ensure Card component in src/components/Card.tsx renders thumbnail image when thumbnail field is present (fallback to content-type-specific placeholder icon)
- [x] T067 [US5] Ensure Content detail page in src/app/content/[slug]/page.tsx renders download links for each attachments[] entry with file name, size indication, and download icon
- [x] T068 [US5] Add build-time validation for thumbnail and attachment paths in src/lib/validation.ts (warn if referenced file does not exist in public/)

### Tests

- [x] T069 [US5] Write E2E test for static asset hosting in tests/e2e/content-detail.spec.ts (navigate to diagram-asset category, verify thumbnail previews on cards, open detail page, verify inline images render, verify download link works)

**Checkpoint**: All user stories are complete. Portal supports the full content lifecycle including assets.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Quality, performance, and deployment readiness across all stories

- [x] T070 [P] Add default placeholder thumbnails per content type in public/thumbnails/ (one SVG/PNG per content type: training, sop, cheat-sheet, constitution, template, tool-guide, playbook, blog, slides, diagram-asset, knowledge-base)
- [x] T071 [P] Configure Tailwind CSS purge and optimize production build output in tailwind.config.ts and next.config.ts
- [x] T072 [P] Add HTML meta tags (title, description) to each page for internal discoverability in src/app/layout.tsx and per-page metadata exports
- [x] T073 Finalize Dockerfile and docker-compose.yml: verify multi-stage build produces working Nginx image, test envsubst for PORT/BASE_PATH, verify image runs on Ubuntu 22.04+
- [x] T074 [P] Add bundle size analysis script to package.json (e.g., @next/bundle-analyzer) and document threshold
- [x] T075 Run quickstart.md validation: follow all steps in specs/001-knowledge-portal/quickstart.md end-to-end on a clean checkout (npm install, dev server, build, Docker build, Docker run)
- [x] T076 Run full test suite (Vitest unit + React Testing Library integration + Playwright E2E) and fix any failures

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational phase completion
  - User stories can proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3 → P4 → P5)
- **Polish (Phase 8)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) — Independent of US1 (uses same content library)
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) — Independent of US1/US2
- **User Story 4 (P4)**: Can start after Foundational (Phase 2) — Uses content detail page from US1 for learning path navigation (T062 depends on T037)
- **User Story 5 (P5)**: Can start after Foundational (Phase 2) — Extends Card (T066 depends on T019) and detail page (T067 depends on T037)

### Within Each User Story

- Sample content before implementation (provides test data)
- Components before pages that use them
- Pages before static param generation
- Implementation before tests (tests validate working code)
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T002-T007, T009-T010)
- All Foundational type/schema tasks marked [P] can run in parallel (T011-T012)
- All Foundational library tasks marked [P] can run in parallel (T014, T017-T018)
- All Foundational UI components marked [P] can run in parallel (T019-T025)
- All Foundational unit tests marked [P] can run in parallel (T027-T030)
- User stories US1, US2, US3 are fully independent and can run in parallel
- US4 and US5 have light dependencies on US1 components but can mostly run in parallel
- Within each user story, tasks marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch sample content creation in parallel:
Task: "T031 Create sample content files in content/training/, content/sops/, content/blogs/"
Task: "T032 Create home-intro.md content in content/home-intro.md"

# Launch components in parallel:
Task: "T033 Create CategoryCard component in src/components/CategoryCard.tsx"
Task: "T034 Create RoleCard component in src/components/RoleCard.tsx"

# Launch tests in parallel (after implementation):
Task: "T040 Write component test for Card in tests/integration/Card.test.tsx"
Task: "T041 Write component test for CategoryCard in tests/integration/CategoryCard.test.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1 — Browse and Discover
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready — portal is usable with basic browsing

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo (search + filters)
4. Add User Story 3 → Test independently → Deploy/Demo (role entry points)
5. Add User Story 4 → Test independently → Deploy/Demo (featured + learning paths)
6. Add User Story 5 → Test independently → Deploy/Demo (asset hosting)
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (browse & discover)
   - Developer B: User Story 2 (search & filter)
   - Developer C: User Story 3 (role entry points)
3. After US1 core pages are done:
   - Developer D: User Story 4 (featured + learning paths — depends on content detail page)
   - Developer E: User Story 5 (asset hosting — depends on Card and detail page)
4. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Constitution Principle II requires unit + integration tests — included in each phase
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
