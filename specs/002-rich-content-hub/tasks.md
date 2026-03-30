# Tasks: Spec-Driven Development Hub — Rich Content

**Input**: Design documents from `/specs/002-rich-content-hub/`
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

**Purpose**: Install new dependencies and configure build tooling for rich content rendering

- [x] T001 Install new npm dependencies: @tailwindcss/typography, remark-gfm, rehype-pretty-code, shiki, remark-github-blockquote-alert, rehype-slug, rehype-autolink-headings, @microflash/rehype-figure (package.json)
- [x] T002 Configure @tailwindcss/typography plugin in tailwind.config.ts (add to plugins array, customize prose theme overrides for heading sizes, line-height, max-width, link colors, and code block styling)
- [x] T003 [P] Create public/assets/slides/ directory for HTML slide deck files

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core libraries, types, icon system, and shared components that ALL user stories depend on

**CRITICAL**: No user story work can begin until this phase is complete

### Types and Configuration

- [x] T004 [P] Add `slideUrl` optional field to ContentItem type in src/types/content.ts
- [x] T005 [P] Create content type icon/color configuration in src/lib/content-type-config.ts (map each of the 11 content types to icon component name, display label, and Tailwind accent color class)

### Icon Components

- [x] T006 [P] Create SVG icon components for content types in src/components/icons/: GraduationCapIcon.tsx, LibraryIcon.tsx, ClipboardIcon.tsx, ZapIcon.tsx, ScaleIcon.tsx, FileIcon.tsx, WrenchIcon.tsx, PlayIcon.tsx, PenIcon.tsx, PresentationIcon.tsx, ImageIcon.tsx (11 icons, each as a reusable React component accepting className prop)
- [x] T007 [P] Create SVG icon components for callouts and UI in src/components/icons/: InfoIcon.tsx, WarningIcon.tsx, LightbulbIcon.tsx, AlertCircleIcon.tsx, OctagonIcon.tsx, CopyIcon.tsx, CheckIcon.tsx (7 icons)
- [x] T008 Create icon barrel export in src/components/icons/index.ts (export all 18 icon components)

### Custom Remark/Rehype Plugins

- [x] T009 [P] Create custom rehype plugin in src/lib/rehype-table-wrap.ts (wrap every `<table>` element in a `<div class="table-overflow overflow-x-auto">` container for responsive horizontal scrolling)

### Shared UI Components

- [x] T010 [P] Create ProseContainer component in src/components/ProseContainer.tsx (wraps children in a centered, max-width prose column using Tailwind Typography `prose prose-slate lg:prose-lg` classes with max-w-prose and mx-auto)
- [x] T011 [P] Create ContentTypeBadge component in src/components/ContentTypeBadge.tsx (renders content type label with corresponding icon and accent color from content-type-config, accepts contentType string prop)
- [x] T012 [P] Create MetadataChip component in src/components/MetadataChip.tsx (renders role, tool, or tag as a styled pill/chip with optional icon, accepts label and variant props)
- [x] T013 [P] Create SectionDivider component in src/components/SectionDivider.tsx (renders a styled horizontal rule with vertical spacing, replaces plain `<hr>` elements)

### Markdown Pipeline Upgrade

- [x] T014 Upgrade content loading pipeline in src/lib/content.ts to integrate remark-gfm, rehype-pretty-code (with Shiki), remark-github-blockquote-alert, rehype-slug, rehype-autolink-headings, @microflash/rehype-figure, and the custom rehype-table-wrap plugin into the existing remark/rehype processing chain
- [x] T015 Update MarkdownRenderer component in src/components/MarkdownRenderer.tsx to apply Tailwind Typography prose classes to rendered HTML content and use ProseContainer wrapper

### Unit Tests for Foundational Libraries

- [x] T016 [P] Write unit tests for rehype-table-wrap plugin in tests/unit/rehype-plugins.test.ts (test that tables are wrapped in overflow container, non-table elements are unchanged, nested tables are handled)
- [x] T017 [P] Write unit tests for content-type-config in tests/unit/content-type-config.test.ts (test that all 11 content types have icon, label, and color mappings; test lookup by contentType string)

**Checkpoint**: Foundation ready — all plugins, icons, configuration, and shared components are in place. User story implementation can now begin.

---

## Phase 3: User Story 1 — Rich Article Reading Experience (Priority: P1) MVP

**Goal**: All content detail pages render with professional typography, styled tables, syntax-highlighted code blocks with copy buttons, styled blockquotes, captioned images, and consistent prose-width layout.

**Independent Test**: Open any existing content detail page and verify headings, code blocks, tables, blockquotes, lists, images, and horizontal rules render with rich styling.

### Sample Content

- [x] T018 [P] [US1] Create a rich-formatting sample content item in content/blogs/rich-formatting-demo.md with Markdown headings (h1-h4), a fenced code block (TypeScript), a table with 6+ columns, ordered/unordered lists, a horizontal rule, inline images, and a standard blockquote — to exercise all rendering paths

### Components

- [x] T019 [P] [US1] Create CodeBlock component in src/components/CodeBlock.tsx (client component with 'use client' directive; wraps pre-rendered syntax-highlighted code from rehype-pretty-code; adds a copy button using navigator.clipboard.writeText with "Copied!" confirmation state using CopyIcon and CheckIcon)

### Implementation

- [x] T020 [US1] Update content detail page in src/app/content/[slug]/page.tsx to wrap article body in ProseContainer, display metadata using ContentTypeBadge and MetadataChip components, and ensure consistent reading layout (centered prose column, metadata header, article body, related content footer)
- [x] T021 [US1] Add CodeBlock client wrapper to MarkdownRenderer in src/components/MarkdownRenderer.tsx (detect pre>code elements in rendered HTML and wrap with CodeBlock component for copy button functionality)
- [x] T021a [P] [US1] Add broken image fallback styling in src/components/Figure.tsx or via global CSS (display a styled placeholder with the alt-text label when an image fails to load, using an onError handler or CSS img::before pseudo-element, instead of the browser-default broken image icon)

### Tests

- [x] T022 [P] [US1] Write component test for CodeBlock in tests/integration/CodeBlock.test.tsx (verify code renders with syntax highlighting classes, copy button exists, copy button interaction)
- [x] T023 [P] [US1] Write component test for MarkdownRenderer rich output in tests/integration/MarkdownRenderer.test.tsx (verify headings have IDs and anchor links, tables are wrapped in overflow container, images are wrapped in figure/figcaption, horizontal rules render as dividers, prose classes are applied)
- [x] T024 [US1] Write E2E test for rich content rendering in tests/e2e/rich-content.spec.ts (navigate to rich-formatting-demo content page, verify heading hierarchy, code block with copy button, table with horizontal scroll, styled blockquote, image with caption, list styling, section divider)

**Checkpoint**: User Story 1 is fully functional. All content detail pages render with rich formatting. This is the MVP.

---

## Phase 4: User Story 2 — Reusable Rich Content Components (Priority: P2)

**Goal**: Content authors can use GitHub-style alert syntax for callouts, images render with captions, and sequential images display as a gallery grid.

**Independent Test**: Create content using `[!INFO]`, `[!WARNING]`, `[!TIP]` callout syntax and verify each renders with distinct styling. Add sequential images and verify gallery rendering.

### Sample Content

- [x] T025 [P] [US2] Update rich-formatting-demo content in content/blogs/rich-formatting-demo.md to add all 5 callout types (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`) plus an `[!INFO]` alias test, an image with alt text caption, and 3 sequential images to trigger gallery rendering

### Components

- [x] T026 [P] [US2] Create Callout component in src/components/Callout.tsx (renders alert-style callout with type-specific icon from icons/, accent color border, background tint, and title; supports note, tip, important, warning, caution types per data-model.md callout styling table)
- [x] T027 [P] [US2] Create Figure component in src/components/Figure.tsx (renders image with optional caption as `<figure>` with `<figcaption>`, responsive max-width, rounded corners, centered layout within prose column)
- [x] T028 [P] [US2] Create Gallery component in src/components/Gallery.tsx (renders 2+ sequential images in a responsive CSS grid: 2 columns for 2 images, 3 columns for 3+ images, consistent gap spacing)

### Implementation

- [x] T029 [US2] Integrate Callout component with MarkdownRenderer in src/components/MarkdownRenderer.tsx (detect remark-github-blockquote-alert output HTML with `markdown-alert` class and replace with Callout React component; map `[!INFO]` as alias for `[!NOTE]` type)
- [x] T030 [US2] Integrate Figure and Gallery components with MarkdownRenderer in src/components/MarkdownRenderer.tsx (detect @microflash/rehype-figure output and render via Figure component; detect sequential figure elements and wrap in Gallery component)

### Tests

- [x] T031 [P] [US2] Write component test for Callout in tests/integration/Callout.test.tsx (verify all 5 callout types render with correct icon, accent color, background, and title; verify empty callout renders without error)
- [x] T032 [P] [US2] Write component test for Figure in tests/integration/Figure.test.tsx (verify image renders with caption from alt text, verify image without alt text renders without figcaption)
- [x] T033 [US2] Write E2E test extending tests/e2e/rich-content.spec.ts (verify all 5 callout types render distinctly, verify image with caption, verify sequential images render as gallery grid)

**Checkpoint**: Rich content components are functional. Authors can use callout syntax and images render with captions and galleries.

---

## Phase 5: User Story 3 — Portal Rebrand (Priority: P3)

**Goal**: All references to "SDD Knowledge Portal" are replaced with "Spec-Driven Development Hub" across the entire codebase.

**Independent Test**: Search the codebase for "SDD Knowledge Portal" and confirm zero matches. Verify browser tab, nav bar, home page, and footer display the new name.

### Implementation

- [x] T034 [US3] Replace all occurrences of "SDD Knowledge Portal" with "Spec-Driven Development Hub" in src/app/layout.tsx (site title in HTML meta, navigation bar header, footer text)
- [x] T035 [P] [US3] Replace all occurrences of "SDD Knowledge Portal" with "Spec-Driven Development Hub" in src/app/page.tsx (home page hero section, any page-level metadata)
- [x] T036 [P] [US3] Replace all occurrences of "SDD Knowledge Portal" with "Spec-Driven Development Hub" in content/home-intro.md and any other content files that reference the old name
- [x] T037 [P] [US3] Replace all occurrences of "SDD Knowledge Portal" with "Spec-Driven Development Hub" in package.json (project name/description), next.config.mjs, docker-compose.yml, Dockerfile, and any other configuration files referencing the old name
- [x] T038 [US3] Verify zero remaining occurrences of "SDD Knowledge Portal" in src/, content/, public/, and root config files (excluding specs/001-knowledge-portal/ which is historical, and git history)

### Tests

- [x] T039 [US3] Write E2E test for rebrand verification in tests/e2e/rebrand.spec.ts (verify browser tab title reads "Spec-Driven Development Hub", verify nav bar title, verify home page hero text, verify footer text)

**Checkpoint**: Portal is fully rebranded. Zero references to the old name remain in the active codebase.

---

## Phase 6: User Story 4 — Slide Content Type and Embed Experience (Priority: P4)

**Goal**: The hub supports a "Slides" content type with interactive iframe embed and "Open Presentation" button on detail pages.

**Independent Test**: Create a sample HTML slide file and a slides content item. Verify the card shows a thumbnail, the detail page shows an interactive iframe, and the "Open Presentation" button opens the slide deck in a new tab.

### Sample Content

- [x] T040 [P] [US4] Create a sample HTML slide deck file in public/assets/slides/sample-slides.html (minimal self-contained HTML presentation with 3-5 slides, basic navigation via keyboard/click, styled for browser viewing)
- [x] T041 [P] [US4] Create a sample slides content item in content/slides/sample-presentation.md with frontmatter: contentType: slides, slideUrl: /assets/slides/sample-slides.html, thumbnail referencing a slide preview image, and a brief Markdown body describing the presentation

### Components

- [x] T042 [US4] Create SlideEmbed component in src/components/SlideEmbed.tsx (renders an interactive iframe with src={slideUrl}, 16:9 aspect ratio via aspect-video class, lazy loading attribute, rounded border styling, and a prominent "Open Presentation" button that opens slideUrl in a new tab with target="_blank" rel="noopener noreferrer")

### Implementation

- [x] T043 [US4] Update content detail page in src/app/content/[slug]/page.tsx to render SlideEmbed component above the article body when contentType is "slides" and slideUrl is present
- [x] T044 [US4] Update content loading in src/lib/content.ts to parse the slideUrl frontmatter field for slides content items
- [x] T045 [US4] Add slideUrl to Zod validation schema in src/lib/validation.ts (optional string field, must end with .html when present, validate file exists in public/assets/slides/ at build time and log warning if missing)
- [x] T046 [US4] Add slideUrl path validation to build-time content validation in src/lib/validation.ts (check that referenced HTML file exists in public/assets/slides/, log warning if not found, do not fail build)

### Tests

- [x] T047 [P] [US4] Write component test for SlideEmbed in tests/integration/SlideEmbed.test.tsx (verify iframe renders with correct src, lazy loading, aspect ratio; verify "Open Presentation" button has correct href, target="_blank", rel="noopener noreferrer"; verify missing slideUrl shows unavailable message)
- [x] T048 [P] [US4] Write unit tests for slideUrl validation in tests/unit/validation.test.ts (add tests: slideUrl accepted when valid .html path, slideUrl rejected when not .html, warning logged when file not found)
- [x] T049 [US4] Write E2E test for slide embed experience in tests/e2e/slide-embed.spec.ts (navigate to slides category, verify sample-presentation card appears with thumbnail, open detail page, verify iframe is present and interactive, verify "Open Presentation" button opens new tab)

**Checkpoint**: Slides content type is fully functional. Users can view embedded presentations and open them full-screen.

---

## Phase 7: User Story 5 — Content Type Visual Distinction (Priority: P5)

**Goal**: Each content type displays a distinct icon and color accent on cards, category pages, metadata blocks, and filter options.

**Independent Test**: Browse the home page and category pages, verify each content type has a unique icon and color on its cards and category headers. Check filter panel for icons.

### Implementation

- [x] T050 [US5] Update Card component in src/components/Card.tsx to display ContentTypeBadge with icon and accent color alongside the existing content type text label
- [x] T051 [P] [US5] Update CategoryCard component in src/components/CategoryCard.tsx to display the corresponding content type icon from content-type-config alongside the category name
- [x] T052 [P] [US5] Update FilterPanel component in src/components/FilterPanel.tsx to display content type icons next to each content type filter option in the checkbox list
- [x] T053 [US5] Update content detail page metadata section in src/app/content/[slug]/page.tsx to use MetadataChip components for roles and tools display (styled chips with labels)

### Tests

- [x] T054 [P] [US5] Write component test for ContentTypeBadge in tests/integration/ContentTypeBadge.test.tsx (verify each of the 11 content types renders with correct icon, label, and accent color; verify unknown content type renders graceful fallback)
- [x] T055 [US5] Write E2E test extending tests/e2e/rich-content.spec.ts (verify home page category cards display icons, verify content cards show content type badges, verify detail page metadata renders styled chips, verify filter panel shows icons next to content type options)

**Checkpoint**: All content types are visually distinct. Users can identify content types at a glance across all views.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Quality, performance, and deployment readiness across all stories

- [x] T056 [P] Update existing sample content files in content/training/, content/sops/, content/blogs/ to use callout syntax and richer Markdown formatting (add at least one callout, one table, and one code block to each) to exercise the full rendering pipeline
- [x] T057 [P] Add Tailwind Typography prose theme customizations in tailwind.config.ts for: heading anchor link styling, callout-specific overrides, table header background color, code block background/border, blockquote left-border accent color
- [x] T058 [P] Ensure all new components are exported from a components barrel file or properly imported across the app
- [x] T059 Run full test suite (Vitest unit + React Testing Library integration + Playwright E2E) and fix any failures
- [x] T060 Run quickstart.md validation: follow all steps in specs/002-rich-content-hub/quickstart.md end-to-end (npm install, dev server verification, build, Docker build, Docker run)
- [x] T061 Verify build output: run npm run build and confirm all static pages generate successfully with no errors, page sizes remain reasonable

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3-7)**: All depend on Foundational phase completion
  - US1 and US3 can proceed in parallel
  - US2 depends on US1 (extends MarkdownRenderer with callout/figure/gallery integration)
  - US4 is independent (can run in parallel with US1/US3)
  - US5 depends on Foundational (ContentTypeBadge) but is otherwise independent
- **Polish (Phase 8)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — No dependencies on other stories
- **User Story 2 (P2)**: Depends on US1 completion (extends MarkdownRenderer that US1 upgrades)
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) — Fully independent of other stories
- **User Story 4 (P4)**: Can start after Foundational (Phase 2) — Independent (SlideEmbed is a new component, touches detail page separately from US1 rendering)
- **User Story 5 (P5)**: Can start after Foundational (Phase 2) — Uses ContentTypeBadge from Foundational, independent of other stories

### Within Each User Story

- Sample content before implementation (provides test data)
- Components before pages that use them
- Implementation before tests (tests validate working code)
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks T002-T003 can run in parallel after T001
- All Foundational icon tasks T006-T007 can run in parallel
- All Foundational component tasks T010-T013 can run in parallel
- Foundational plugin T009 can run in parallel with icon/component tasks
- User stories US1, US3, US4, US5 can run in parallel after Foundational
- US2 must wait for US1 to complete (extends MarkdownRenderer)
- Within each user story, tasks marked [P] can run in parallel

---

## Parallel Example: User Story 1

```bash
# Launch sample content creation:
Task: "T018 Create rich-formatting-demo content in content/blogs/rich-formatting-demo.md"

# Launch component creation in parallel:
Task: "T019 Create CodeBlock component in src/components/CodeBlock.tsx"

# After T018-T019, proceed with implementation:
Task: "T020 Update content detail page for prose layout"
Task: "T021 Add CodeBlock wrapper to MarkdownRenderer"

# Launch tests in parallel:
Task: "T022 Write component test for CodeBlock"
Task: "T023 Write component test for MarkdownRenderer"
Task: "T024 Write E2E test for rich content rendering"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1 — Rich Article Reading
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready — articles render with professional rich formatting

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP — rich articles!)
3. Add User Story 2 → Test independently → Deploy/Demo (callouts + galleries)
4. Add User Story 3 → Test independently → Deploy/Demo (rebranded hub)
5. Add User Story 4 → Test independently → Deploy/Demo (slide presentations)
6. Add User Story 5 → Test independently → Deploy/Demo (visual icons)
7. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (rich rendering — MVP)
   - Developer B: User Story 3 (rebrand — independent)
   - Developer C: User Story 4 (slides — independent)
3. After US1 completes:
   - Developer A: User Story 2 (callouts/galleries — depends on US1)
   - Developer D: User Story 5 (icons — independent)
4. Stories integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Constitution Principle II requires unit + integration tests — included in each phase
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
