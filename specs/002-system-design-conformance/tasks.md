# Tasks: System Design Conformance (SDD Knowledge Portal)

**Input**: Design documents from `/specs/002-system-design-conformance/`  
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Pack structure + optional release gate in `tests/unit/conformance-pack-structure.test.ts`; SC-002 + runtime script guard in `tests/e2e/conformance-a11y.spec.ts` and `tests/e2e/conformance-external-scripts.spec.ts` (requires `npx playwright install chromium`).

**Organization**: Phase 2 is **test/scan hooks only** (no RRDS tokens) so **US1 documentation can start immediately** after Phase 2. Token work begins in US2 (addresses analyze finding **I1**).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no blocking dependencies within the phase)
- **[Story]**: [US1]–[US4] for user-story phases only

## Path Conventions

Single Next.js app: `src/`, `tests/`, `scripts/`, `specs/002-system-design-conformance/`, `reference_standards/rrxui/`, `docker/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify build; conformance pack stubs are **already seeded** in-repo (update as needed).

- [x] T001 Run `npm ci` and `npm run build` at the **repository root** (clone path may vary) to confirm clean baseline
- [x] T002 [P] Align stub content in `specs/002-system-design-conformance/*.md` with latest `contracts/conformance-pack.md` and `data-model.md` (includes `ops-checklist.md`, `walkthrough-record.md`)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Automated hooks only — **does not** add RRDS tokens (moved to US2).

**⚠️ CRITICAL**: Complete before user story phases.

- [x] T003 [P] Ensure `scripts/check-third-party-scripts.mjs` and `npm run check:third-party` in `package.json` pass after `npm run build`
- [ ] T004 [P] Ensure `@axe-core/playwright` is listed in `package.json` devDependencies and `tests/e2e/conformance-a11y.spec.ts` + `tests/e2e/conformance-external-scripts.spec.ts` exist; run `npx playwright install chromium` where network allows

**Checkpoint**: `npm test` passes; `npm run check:third-party` passes with existing `out/`; E2E runs where Playwright browsers are installed.

---

## Phase 3: User Story 1 — Baseline the standard and prove gaps (Priority: P1) 🎯 MVP

**Goal**: Filled conformance pack + gap analysis including **FR-005** and **FR-006** + **SC-003** / **SC-004** records.

**Independent Test**: Reviewer validates `baseline.md`, `traceability-matrix.md`, `gap-register.md`, `ops-checklist.md`, `walkthrough-record.md` per `spec.md` User Story 1.

### Implementation for User Story 1

- [x] T005 [US1] Replace placeholders in `specs/002-system-design-conformance/baseline.md` with `git rev-parse HEAD`, external document ID/version or `N/A`, and `recorded_at` per `data-model.md`
- [x] T006 [P] [US1] Populate `specs/002-system-design-conformance/traceability-matrix.md` with rows for FR-001 through FR-014 and SC-001 through SC-004 including verification_method, evidence_link, and status (cite `tests/unit/conformance-pack-structure.test.ts` and E2E paths where applicable)
- [x] T007 [US1] Audit `src/app/layout.tsx`, `src/app/globals.css`, `tailwind.config.ts`, and `docker/nginx.conf.template` against `reference_standards/rrxui/design_system.md`; record gaps in `specs/002-system-design-conformance/gap-register.md`
- [x] T008 [P] [US1] Extend journey-level gaps in `specs/002-system-design-conformance/gap-register.md` for home, browse+search/filter, category listing, role listing, content detail, learning paths
- [x] T009 [US1] Complete **IA / navigation** subsection in `specs/002-system-design-conformance/gap-register.md` for **FR-005** (prescribed IA vs `src/app` nav and routes, or `N/A`)
- [x] T010 [US1] Complete **Content & data-flow** subsection in `specs/002-system-design-conformance/gap-register.md` for **FR-006** (prescribed vs actual Markdown → build → `out/` → Nginx)
- [x] T011 [US1] Replace template row in `specs/002-system-design-conformance/waiver-log.md` with real table usage guidance; keep `approver_engineering` and `approver_security_platform` columns for **FR-011**
- [x] T012 [P] [US1] Run production build and refresh `specs/002-system-design-conformance/script-inventory.md` (grep `out/**/*.html` per `quickstart.md`)
- [x] T013 [US1] Finalize `specs/002-system-design-conformance/accessibility-bar.md` per **FR-012** / **FR-013** and spec Clarifications
- [x] T014 [US1] Complete `specs/002-system-design-conformance/ops-checklist.md` for **SC-003** (mark pass / waived / N/A); for release CI set `RELEASE_GATE=1` and ensure `npm test` passes per `quickstart.md`
- [ ] T015 [US1] Run timed contributor walkthrough for **SC-004**; update `specs/002-system-design-conformance/walkthrough-record.md` with `walkthrough_complete`, `duration_minutes` ≤ 30, `participant_role`, and `result` so unit test logic in `tests/unit/conformance-pack-structure.test.ts` passes when complete

**Checkpoint**: US1 documentation and automated pack-structure tests align.

---

## Phase 4: User Story 2 — End-user experience matches approved UX/UI (Priority: P2)

**Goal**: RRDS tokens in code + components; **serious/critical** axe violations cleared on six routes (see `tests/e2e/conformance-a11y.spec.ts`).

**Independent Test**: `npm run test:e2e -- tests/e2e/conformance-a11y.spec.ts` green (after Playwright install); `npm test` green.

### Tests for User Story 2

- [ ] T016 [P] [US2] Fix any **serious/critical** axe violations reported by `tests/e2e/conformance-a11y.spec.ts` or document waivers in `waiver-log.md` / `gap-register.md`

### Implementation for User Story 2

- [x] T017 [US2] Add initial and expanded RRDS semantic CSS custom properties to `src/app/globals.css` per `gap-register.md` and `contracts/rrds-token-mapping.md` (include `.dark` only if dark theme is in-scope)
- [x] T018 [US2] Extend `tailwind.config.ts` to map semantic tokens to `hsl(var(--...) / <alpha-value>)` for variables in T017
- [x] T019 [US2] When dark is in-scope, add `next-themes` and provider markup in `src/app/layout.tsx` per `research.md`; otherwise confirm `N/A` in `accessibility-bar.md`
- [x] T020 [P] [US2] Refactor `src/app/layout.tsx` header, nav, and footer classes to RRDS layout and typography tokens
- [x] T021 [P] [US2] Refactor `src/components/Card.tsx` and `src/components/CategoryCard.tsx` to semantic token Tailwind classes only (no raw hex in TSX)
- [x] T022 [P] [US2] Refactor `src/components/FilterPanel.tsx`, `src/components/FilterChip.tsx`, and `src/components/SearchBar.tsx` to RRDS interaction patterns
- [x] T023 [US2] Refactor `src/components/Pagination.tsx`, `src/components/Breadcrumb.tsx`, and `src/components/EmptyState.tsx` to RRDS patterns
- [x] T024 [US2] Refactor `src/components/RoleCard.tsx`, `src/components/FeaturedSection.tsx`, `src/components/LearningPathNav.tsx`, and `src/components/MarkdownRenderer.tsx` to RRDS tokens

**Checkpoint**: US2 complete; axe E2E passes or waivers recorded.

---

## Phase 5: User Story 3 — Security and operational expectations (Priority: P3)

**Goal**: Nginx/Docker alignment; third-party script policy enforced.

**Independent Test**: `npm run check:third-party`; `tests/e2e/conformance-external-scripts.spec.ts`; ops rows in `traceability-matrix.md`.

### Tests for User Story 3

- [ ] T025 [P] [US3] Keep `tests/e2e/conformance-external-scripts.spec.ts` green alongside `npm run check:third-party`

### Implementation for User Story 3

- [x] T026 [US3] Update `docker/nginx.conf.template` per `gap-register.md` and `research.md` (coordinate must-fix waivers)
- [x] T027 [P] [US3] Document `PORT`, `BASE_PATH`, smoke steps in `specs/002-system-design-conformance/gap-register.md` or `ops-checklist.md` for `docker-compose.yml` / `Dockerfile`
- [x] T028 [US3] Rebuild and refresh `specs/002-system-design-conformance/script-inventory.md`; reconcile **FR-014**

**Checkpoint**: US3 complete.

---

## Phase 6: User Story 4 — Architecture, modules, and data flow (Priority: P4)

**Goal**: `architecture-overview.md` supports **SC-004** walkthrough.

**Independent Test**: Contributor drill using `architecture-overview.md` + pack (timed in `walkthrough-record.md`).

### Implementation for User Story 4

- [x] T029 [US4] Expand `specs/002-system-design-conformance/architecture-overview.md` module map and narrative for `src/lib/*`, `src/app/*`, `content/`, `metadata/`, `docker/`
- [x] T030 [P] [US4] Refine Mermaid diagram in `specs/002-system-design-conformance/architecture-overview.md`
- [x] T031 [US4] Link `specs/002-system-design-conformance/traceability-matrix.md` architecture/data-flow rows to `architecture-overview.md` headings

**Checkpoint**: US4 complete.

---

## Phase 7: Polish & Cross-Cutting Concerns

- [x] T032 [P] Update `specs/002-system-design-conformance/gap-register.md` statuses post-remediation
- [x] T033 Write `specs/002-system-design-conformance/conformance-summary.md` per **FR-010**
- [ ] T034 Run `npm run lint`, `npm test`, `npm run check:third-party`, `npm run test:e2e` (conformance specs), and `docker compose build` per `quickstart.md`
- [x] T035 [P] Complete evidence_link column in `specs/002-system-design-conformance/traceability-matrix.md` for each FR/SC

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1** → none  
- **Phase 2** → Phase 1; **blocks** Phases 3–7  
- **Phase 3 (US1)** → Phase 2 only (no token dependency)  
- **Phase 4 (US2)** → Phase 2 + US1 gap-register for scope  
- **Phase 5 (US3)** → Phase 2; soft-wait for stable `out/` after US2  
- **Phase 6 (US4)** → Phase 2; refresh after US2–US3 as needed  
- **Phase 7** → after targeted stories  

### User Story Dependencies

| Story | Depends on |
|-------|------------|
| US1 | Phase 2 |
| US2 | US1 + Phase 2 |
| US3 | US2 recommended |
| US4 | US1 minimum; refresh after code stabilizes |

### Parallel Opportunities

- **US1**: T006, T008, T012 [P] after T005  
- **US2**: T020–T022 [P] batches  
- **US3**: T025, T027 [P]  
- **US4**: T030 [P] with T029  
- **Polish**: T032, T035 [P]  

### MVP Scope

Phase 1 + Phase 2 + Phase 3 (US1) delivers auditable conformance pack with automated pack-structure tests.

---

## Notes

- **T016** is the explicit axe-remediation loop; do not use vague “skip or tag” without a documented CI policy — prefer fixing violations or waivers.  
- **RELEASE_GATE=1** enforces closed `ops-checklist.md` items in `npm test`.  
- Re-run `script-inventory.md` and `check:third-party` after dependency or `next.config.mjs` changes.
