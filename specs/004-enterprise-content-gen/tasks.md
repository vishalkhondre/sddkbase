# Tasks: Enterprise Content Generation — Full Module Coverage

**Input**: Design documents from `/specs/004-enterprise-content-gen/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md

**Tests**: Not applicable — this is a content generation project. Validation is via `python scripts/office/validate.py` for DOCX files and metadata schema validation by the portal build pipeline.

**Organization**: Tasks are grouped by user story (mapped to production waves). Each wave is independently deliverable — publishing any wave's content adds immediate value to the portal.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Verify tooling, validate existing content patterns, and prepare content directories

- [x] T001 Verify `docx` npm package is installed and available for DOCX generation
- [x] T002 Verify `python scripts/office/validate.py` script exists and runs correctly
- [x] T003 [P] Create missing content directories: `content/ux/`, `content/patterns/` if they don't exist
- [x] T004 [P] Audit existing metadata in `content/metadata/` to confirm 14 published slugs and no conflicts with planned slugs

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Establish the DOCX generation pattern and HTML companion template that all subsequent items will follow

**CRITICAL**: No content generation can begin until these patterns are validated

- [x] T005 Create a reusable DOCX generation reference script (`scripts/content/docx-reference.js`) documenting the exact `docx` package patterns: cover block, H1/H2/H3 styles, callout boxes, tables, header/footer — all using the design system from CLAUDE.md Section 9
- [x] T006 Create a reusable HTML companion reference template (`scripts/content/html-companion-reference.html`) with the exact inline-style structure from CLAUDE.md Section 9

**Checkpoint**: Reference patterns established — content generation can begin

---

## Phase 3: User Story 1 — Developer Finds Standards (Priority: P1) — Wave 1a: M01 Standards

**Goal**: Publish all 8 cross-cutting organizational standards so developers, architects, and QA engineers have authoritative reference documents for every engineering domain.

**Independent Test**: Any single standard (e.g., API Standards) appears on the portal Explore page, is searchable by title/tags, filters correctly by category "knowledge-base" and branch 1, renders inline HTML, and offers DOCX download.

### Implementation for User Story 1 — M01 Standards (8 items)

- [x] T00- [x] T007 [P] [US1] Generate DOCX for B01-ui-ux-standards: UI/UX Standards in `content/standards/B01-ui-ux-standards.docx` — Sections: Overview, Principles, Standards (design tokens, accessibility, responsive design, component library), Good/Bad Examples, Quick Reference, Enforcement. Include "Traditional vs. AI-Accelerated" comparison.
- [x] T00- [x] T008 [P] [US1] Generate HTML companion for B01-ui-ux-standards in `content/standards/B01-ui-ux-standards.html`
- [x] T00- [x] T009 [P] [US1] Generate metadata JSON for B01-ui-ux-standards in `content/metadata/B01-ui-ux-standards.json` — category: knowledge-base, roles: [developer, ux-designer, architect], branch: 1, phase: 1
- [x] T010 [P] [US1] Generate DOCX for B01-api-standards: API Standards in `content/standards/B01-api-standards.docx` — Sections: Overview, Principles (REST conventions, versioning, pagination, error responses), Standards with rationale, Good/Bad Examples, Quick Reference, Enforcement.
- [x] T011 [P] [US1] Generate HTML companion for B01-api-standards in `content/standards/B01-api-standards.html`
- [x] T012 [P] [US1] Generate metadata JSON for B01-api-standards in `content/metadata/B01-api-standards.json` — category: knowledge-base, roles: [developer, architect], branch: 1, phase: 1
- [x] T013 [P] [US1] Generate DOCX for B01-data-standards: Data Standards in `content/standards/B01-data-standards.docx` — Sections: Overview, Principles (schema governance, naming conventions, data quality, privacy), Standards, Examples, Quick Reference, Enforcement.
- [x] T014 [P] [US1] Generate HTML companion for B01-data-standards in `content/standards/B01-data-standards.html`
- [x] T015 [P] [US1] Generate metadata JSON for B01-data-standards in `content/metadata/B01-data-standards.json` — category: knowledge-base, roles: [developer, architect, business-analyst], branch: 1, phase: 1
- [x] T016 [P] [US1] Generate DOCX for B01-security-standards: Security Engineering Standards in `content/standards/B01-security-standards.docx` — Sections: Overview, Principles (defense in depth, least privilege, secure defaults), Standards (auth, input validation, secrets management, dependency scanning), Examples, Quick Reference, Enforcement.
- [x] T017 [P] [US1] Generate HTML companion for B01-security-standards in `content/standards/B01-security-standards.html`
- [x] T018 [P] [US1] Generate metadata JSON for B01-security-standards in `content/metadata/B01-security-standards.json` — category: knowledge-base, roles: [developer, architect, qa], branch: 1, phase: 1
- [x] T019 [P] [US1] Generate DOCX for B01-observability-standards: Observability Standards in `content/standards/B01-observability-standards.docx` — Sections: Overview, Principles (structured logging, distributed tracing, metrics, alerting), Standards, Examples, Quick Reference, Enforcement.
- [x] T020 [P] [US1] Generate HTML companion for B01-observability-standards in `content/standards/B01-observability-standards.html`
- [x] T021 [P] [US1] Generate metadata JSON for B01-observability-standards in `content/metadata/B01-observability-standards.json` — category: knowledge-base, roles: [developer, architect, support], branch: 1, phase: 1
- [x] T022 [P] [US1] Generate DOCX for B01-error-handling-standards: Error Handling Standards in `content/standards/B01-error-handling-standards.docx` — Sections: Overview, Principles (fail fast, user-friendly messages, error categorization), Standards (error codes, retry patterns, circuit breakers), Examples, Quick Reference, Enforcement.
- [x] T023 [P] [US1] Generate HTML companion for B01-error-handling-standards in `content/standards/B01-error-handling-standards.html`
- [x] T024 [P] [US1] Generate metadata JSON for B01-error-handling-standards in `content/metadata/B01-error-handling-standards.json` — category: knowledge-base, roles: [developer, qa], branch: 1, phase: 1
- [x] T025 [P] [US1] Generate DOCX for B01-devops-standards: DevOps & CI/CD Standards in `content/standards/B01-devops-standards.docx` — Sections: Overview, Principles (infrastructure as code, immutable deployments, automated pipelines), Standards (branching strategy, release management, environment parity), Examples, Quick Reference, Enforcement.
- [x] T026 [P] [US1] Generate HTML companion for B01-devops-standards in `content/standards/B01-devops-standards.html`
- [x] T027 [P] [US1] Generate metadata JSON for B01-devops-standards in `content/metadata/B01-devops-standards.json` — category: knowledge-base, roles: [developer, architect, release-manager], branch: 1, phase: 1
- [x] T028 [P] [US1] Generate DOCX for B01-ai-ml-standards: AI/ML Lifecycle Standards in `content/standards/B01-ai-ml-standards.docx` — Sections: Overview, Principles (model governance, data lineage, experiment tracking, responsible AI), Standards (training pipeline, model versioning, monitoring, bias detection), Examples, Quick Reference, Enforcement.
- [x] T029 [P] [US1] Generate HTML companion for B01-ai-ml-standards in `content/standards/B01-ai-ml-standards.html`
- [x] T030 [P] [US1] Generate metadata JSON for B01-ai-ml-standards in `content/metadata/B01-ai-ml-standards.json` — category: knowledge-base, roles: [developer, architect, product-owner], branch: 1, phase: 1
- [x] T031 [US1] Validate all 8 DOCX files via `python scripts/office/validate.py content/standards/B01-*.docx`
- [x] T032 [US1] Update PLATFORM_MASTER_TRACKER.md — mark all M01 standard rows complete

**Checkpoint**: All 8 M01 standards published. Portal shows 24 items (16 existing + 8 new). Developers can find standards for any domain.

---

## Phase 4: User Story 2 — Scrum Master Sets Up Governance (Priority: P1) — Wave 1b: M02 + M05

**Goal**: Publish governance constitution templates (L1–L3), anti-patterns guide, deviation workflow, and CI enforcement gates so teams can establish project governance.

**Independent Test**: The L1 constitution template appears on portal, renders as a usable template with [PLACEHOLDER] markers, links to L2/L3 via related items.

### Implementation for User Story 2 — M02 Governance (5 items) + M05 CI (1 item)

- [x] T033 [P] [US2] Generate DOCX for B02-constitution-template-l1: L1 Organization Constitution Template in `content/governance/B02-constitution-template-l1.docx` — Template structure with [PLACEHOLDER] markers for org name, principles, standards references, enforcement policies. Instructions in grey italic. Include "Before AI" vs. "Constitution-as-Code" comparison.
- [x] T034 [P] [US2] Generate HTML companion for B02-constitution-template-l1 in `content/governance/B02-constitution-template-l1.html`
- [x] T035 [P] [US2] Generate metadata JSON for B02-constitution-template-l1 in `content/metadata/B02-constitution-template-l1.json` — category: template, roles: [engineering-manager, architect, scrum-master], branch: 2, phase: 1
- [x] T036 [P] [US2] Generate DOCX for B02-constitution-template-l2: L2 Platform Constitution Template in `content/governance/B02-constitution-template-l2.docx` — Extends L1 with platform-specific standards, tech stack constraints, shared services. [PLACEHOLDER] markers for platform name, team boundaries, API contracts.
- [x] T037 [P] [US2] Generate HTML companion for B02-constitution-template-l2 in `content/governance/B02-constitution-template-l2.html`
- [x] T038 [P] [US2] Generate metadata JSON for B02-constitution-template-l2 in `content/metadata/B02-constitution-template-l2.json` — category: template, roles: [engineering-manager, architect], branch: 2, phase: 1
- [x] T039 [P] [US2] Generate DOCX for B02-constitution-template-l3: L3 Project Constitution Template in `content/governance/B02-constitution-template-l3.docx` — Extends L2 with project-specific decisions, branching strategy, testing requirements, deployment config. [PLACEHOLDER] markers for project name, repo URL, team members.
- [x] T040 [P] [US2] Generate HTML companion for B02-constitution-template-l3 in `content/governance/B02-constitution-template-l3.html`
- [x] T041 [P] [US2] Generate metadata JSON for B02-constitution-template-l3 in `content/metadata/B02-constitution-template-l3.json` — category: template, roles: [engineering-manager, architect, scrum-master, developer], branch: 2, phase: 1
- [x] T042 [P] [US2] Generate DOCX for B02-governance-anti-patterns: Governance Anti-Patterns Guide in `content/governance/B02-governance-anti-patterns.docx` — Each anti-pattern: Name, Description, "Before AI" scenario, "With SDD" improvement, Detection signals, Remediation steps. Cover: over-governance, under-governance, cargo-cult compliance, shadow processes, governance theater.
- [x] T043 [P] [US2] Generate HTML companion for B02-governance-anti-patterns in `content/governance/B02-governance-anti-patterns.html`
- [x] T044 [P] [US2] Generate metadata JSON for B02-governance-anti-patterns in `content/metadata/B02-governance-anti-patterns.json` — category: governance, roles: [engineering-manager, scrum-master, architect], branch: 2, phase: 1
- [x] T045 [P] [US2] Generate DOCX for B02-deviation-workflow: Deviation Request Workflow in `content/governance/B02-deviation-workflow.docx` — SOP structure: Purpose, Scope, Roles (requester, reviewer, approver), Process steps (request → review → approve/reject → implement → audit), Deviation request template embedded, Completion checklist.
- [x] T046 [P] [US2] Generate HTML companion for B02-deviation-workflow in `content/governance/B02-deviation-workflow.html`
- [x] T047 [P] [US2] Generate metadata JSON for B02-deviation-workflow in `content/metadata/B02-deviation-workflow.json` — category: sop, roles: [all-roles], branch: 2, phase: 1
- [x] T048 [P] [US2] Generate DOCX for B05-ci-enforcement-gates: CI/CD Enforcement Gates Guide in `content/standards/B05-ci-enforcement-gates.docx` — Overview, Gate categories (lint, test, coverage, security scan, spec validation, constitution compliance), Gate configuration per pipeline stage, Bypass/override process, Integration with SDD workflow.
- [x] T049 [P] [US2] Generate HTML companion for B05-ci-enforcement-gates in `content/standards/B05-ci-enforcement-gates.html`
- [x] T050 [P] [US2] Generate metadata JSON for B05-ci-enforcement-gates in `content/metadata/B05-ci-enforcement-gates.json` — category: knowledge-base, roles: [developer, architect, release-manager], branch: 5, phase: 1
- [x] T051 [US2] Validate all 6 DOCX files via `python scripts/office/validate.py content/governance/B02-*.docx content/standards/B05-*.docx`
- [x] T052 [US2] Update PLATFORM_MASTER_TRACKER.md — mark all M02 and M05 rows complete

**Checkpoint**: Foundation complete (Wave 1). Portal shows 30 items. All governance and standards content published.

---

## Phase 5: User Story 4 — Architect Uses Spec Templates (Priority: P2) — Wave 2a: M03 Templates

**Goal**: Publish 6 spec templates, domain pattern catalog, environment config guide, and spec template gallery so architects and developers can start the SDD workflow with proper templates.

**Independent Test**: Feature spec template appears on portal, renders with [PLACEHOLDER] markers visible, offers DOCX download, and links to related templates.

### Implementation for User Story 4 — M03 Spec Templates (9 items)

- [x] T053 [P] [US4] Generate DOCX for B03-tpl-feature-spec: Feature Spec Template in `content/templates/B03-tpl-feature-spec.docx` — Template with [PLACEHOLDER] sections: Problem Statement, User Scenarios, Functional Requirements, Success Criteria, Key Entities. Instructions in grey italic explaining how /specify auto-fills these.
- [x] T054 [P] [US4] Generate HTML companion for B03-tpl-feature-spec in `content/templates/B03-tpl-feature-spec.html`
- [x] T055 [P] [US4] Generate metadata JSON for B03-tpl-feature-spec in `content/metadata/B03-tpl-feature-spec.json` — category: template, roles: [developer, architect, business-analyst, product-owner], branch: 3, phase: 2
- [x] T056 [P] [US4] Generate DOCX for B03-tpl-bugfix-spec: Bug Fix Spec Template in `content/templates/B03-tpl-bugfix-spec.docx` — Template: Bug Description, Reproduction Steps, Root Cause Analysis [PLACEHOLDER], Fix Approach, Regression Tests, Rollback Plan.
- [x] T057 [P] [US4] Generate HTML companion for B03-tpl-bugfix-spec in `content/templates/B03-tpl-bugfix-spec.html`
- [x] T058 [P] [US4] Generate metadata JSON for B03-tpl-bugfix-spec in `content/metadata/B03-tpl-bugfix-spec.json` — category: template, roles: [developer, qa], branch: 3, phase: 2
- [x] T059 [P] [US4] Generate DOCX for B03-tpl-refactor-spec: Refactor Spec Template in `content/templates/B03-tpl-refactor-spec.docx` — Template: Current State, Target State, Migration Strategy [PLACEHOLDER], Risk Assessment, Test Coverage Requirements, Rollback Plan.
- [x] T060 [P] [US4] Generate HTML companion for B03-tpl-refactor-spec in `content/templates/B03-tpl-refactor-spec.html`
- [x] T061 [P] [US4] Generate metadata JSON for B03-tpl-refactor-spec in `content/metadata/B03-tpl-refactor-spec.json` — category: template, roles: [developer, architect], branch: 3, phase: 2
- [x] T062 [P] [US4] Generate DOCX for B03-tpl-api-spec: API Endpoint Spec Template in `content/templates/B03-tpl-api-spec.docx` — Template: Endpoint Overview, Request/Response Contract [PLACEHOLDER], Auth Requirements, Rate Limits, Error Responses, Versioning Strategy, Integration Tests.
- [x] T063 [P] [US4] Generate HTML companion for B03-tpl-api-spec in `content/templates/B03-tpl-api-spec.html`
- [x] T064 [P] [US4] Generate metadata JSON for B03-tpl-api-spec in `content/metadata/B03-tpl-api-spec.json` — category: template, roles: [developer, architect], branch: 3, phase: 2
- [x] T065 [P] [US4] Generate DOCX for B03-tpl-ui-spec: UI Screen Spec Template in `content/templates/B03-tpl-ui-spec.docx` — Template: Screen Purpose, User Flow [PLACEHOLDER], Component Inventory, State Management, Accessibility Requirements, Design System References, Responsive Breakpoints.
- [x] T066 [P] [US4] Generate HTML companion for B03-tpl-ui-spec in `content/templates/B03-tpl-ui-spec.html`
- [x] T067 [P] [US4] Generate metadata JSON for B03-tpl-ui-spec in `content/metadata/B03-tpl-ui-spec.json` — category: template, roles: [developer, ux-designer], branch: 3, phase: 2
- [x] T068 [P] [US4] Generate DOCX for B03-tpl-migration-spec: Data Migration Spec Template in `content/templates/B03-tpl-migration-spec.docx` — Template: Migration Scope, Source/Target Schema [PLACEHOLDER], Transformation Rules, Validation Criteria, Rollback Strategy, Downtime Window, Data Integrity Checks.
- [x] T069 [P] [US4] Generate HTML companion for B03-tpl-migration-spec in `content/templates/B03-tpl-migration-spec.html`
- [x] T070 [P] [US4] Generate metadata JSON for B03-tpl-migration-spec in `content/metadata/B03-tpl-migration-spec.json` — category: template, roles: [developer, architect], branch: 3, phase: 2
- [x] T071 [P] [US4] Generate DOCX for B03-domain-patterns: Domain Pattern Catalog in `content/patterns/B03-domain-patterns.docx` — Catalog of reusable patterns: pagination, auth flows, file upload, notification, search, caching, event sourcing, CQRS. Each pattern: Problem, Solution, AI-Assist Tip, Example Usage, Related Standards.
- [x] T072 [P] [US4] Generate HTML companion for B03-domain-patterns in `content/patterns/B03-domain-patterns.html`
- [x] T073 [P] [US4] Generate metadata JSON for B03-domain-patterns in `content/metadata/B03-domain-patterns.json` — category: knowledge-base, roles: [developer, architect], branch: 3, phase: 2
- [x] T074 [P] [US4] Generate DOCX for B03-env-config: Environment Configuration Guide in `content/patterns/B03-env-config.docx` — Guide: Environment types (dev/staging/prod), Config hierarchy, Secrets management, Feature flags, Environment parity, Docker config patterns.
- [x] T075 [P] [US4] Generate HTML companion for B03-env-config in `content/patterns/B03-env-config.html`
- [x] T076 [P] [US4] Generate metadata JSON for B03-env-config in `content/metadata/B03-env-config.json` — category: knowledge-base, roles: [developer, architect, release-manager], branch: 3, phase: 2
- [x] T077 [US4] Generate interactive HTML slides for B03-spec-template-gallery: Spec Template Gallery in `content/slides/B03-spec-template-gallery.html` — Dark-bg slide deck showcasing all 6 templates with when-to-use guidance, AI-assist tips per template, and side-by-side old-vs-new comparison.
- [x] T078 [US4] Generate metadata JSON for B03-spec-template-gallery in `content/metadata/B03-spec-template-gallery.json` — category: interactive-slides, roles: [all-roles], branch: 3, phase: 2, format: html
- [x] T079 [US4] Validate all M03 DOCX files via `python scripts/office/validate.py content/templates/B03-*.docx content/patterns/B03-*.docx`
- [x] T080 [US4] Update PLATFORM_MASTER_TRACKER.md — mark all M03 rows complete

**Checkpoint**: All spec templates and patterns published. Developers can start using the SDD workflow with proper templates.

---

## Phase 6: Testing Infrastructure + Remaining SOPs — Wave 2b: M04 Testing + M08 SOPs

**Goal**: Publish test strategy, testing standards, and remaining SOPs so teams have the execution framework for code review, testing, onboarding, and incident response.

**Independent Test**: Test Strategy Playbook appears on portal, renders inline, links to functional/security/performance testing standards.

### Implementation — M04 Testing (4 items)

- [x] T081 [P] [US1] Generate DOCX for B04-test-strategy-playbook: Test Strategy Playbook in `content/testing/B04-test-strategy-playbook.docx` — Playbook structure: Executive Summary, Test Pyramid Strategy, Test Types (unit/integration/e2e/contract), AI-Generated Code Testing (special considerations), Coverage Targets, Tool Selection, CI Integration. "Before AI" vs. "With SDD" testing comparison.
- [x] T082 [P] [US1] Generate HTML companion for B04-test-strategy-playbook in `content/testing/B04-test-strategy-playbook.html`
- [x] T083 [P] [US1] Generate metadata JSON for B04-test-strategy-playbook in `content/metadata/B04-test-strategy-playbook.json` — category: playbook, roles: [qa, developer, architect], branch: 4, phase: 2
- [x] T084 [P] [US1] Generate DOCX for B04-functional-testing: Functional Testing Standards in `content/testing/B04-functional-testing.docx` — Standards: test naming, arrangement (AAA pattern), assertion patterns, test data management, mocking strategy, test isolation, BDD scenarios, AI-generated test validation.
- [x] T085 [P] [US1] Generate HTML companion for B04-functional-testing in `content/testing/B04-functional-testing.html`
- [x] T086 [P] [US1] Generate metadata JSON for B04-functional-testing in `content/metadata/B04-functional-testing.json` — category: knowledge-base, roles: [developer, qa], branch: 4, phase: 2
- [x] T087 [P] [US1] Generate DOCX for B04-security-testing: Security Testing Standards in `content/testing/B04-security-testing.docx` — Standards: OWASP Top 10 test coverage, SAST/DAST integration, dependency vulnerability scanning, secrets detection, penetration testing cadence, AI-generated code security review.
- [x] T088 [P] [US1] Generate HTML companion for B04-security-testing in `content/testing/B04-security-testing.html`
- [x] T089 [P] [US1] Generate metadata JSON for B04-security-testing in `content/metadata/B04-security-testing.json` — category: knowledge-base, roles: [developer, qa, architect], branch: 4, phase: 2
- [x] T090 [P] [US1] Generate DOCX for B04-performance-testing: Performance Testing Standards in `content/testing/B04-performance-testing.docx` — Standards: load testing, stress testing, benchmarking, performance budgets, Core Web Vitals, profiling, regression detection, AI-assisted performance optimization.
- [x] T091 [P] [US1] Generate HTML companion for B04-performance-testing in `content/testing/B04-performance-testing.html`
- [x] T092 [P] [US1] Generate metadata JSON for B04-performance-testing in `content/metadata/B04-performance-testing.json` — category: knowledge-base, roles: [developer, qa, architect], branch: 4, phase: 2
- [x] T093 [US1] Validate all M04 DOCX files via `python scripts/office/validate.py content/testing/B04-*.docx`

### Implementation — M08 Remaining SOPs (4 items — maps to US3: Team Lead Onboards)

- [x] T094 [P] [US3] Generate DOCX for B08-sop-project-bootstrap: Project Bootstrap SOP in `content/sops/B08-sop-project-bootstrap.docx` — SOP structure: Purpose, Scope, Roles Table, Process Steps (repo creation, constitution setup, standards wiring, CI pipeline, SpecKit init, first spec), Checklist, Related Docs. "Before" (manual wiki setup) vs. "After" (automated scaffolding).
- [x] T095 [P] [US3] Generate HTML companion for B08-sop-project-bootstrap in `content/sops/B08-sop-project-bootstrap.html`
- [x] T096 [P] [US3] Generate metadata JSON for B08-sop-project-bootstrap in `content/metadata/B08-sop-project-bootstrap.json` — category: sop, roles: [architect, engineering-manager, scrum-master], branch: 8, phase: 2
- [x] T097 [P] [US3] Generate DOCX for B08-sop-onboarding: Team Onboarding SOP in `content/sops/B08-sop-onboarding.docx` — SOP: Purpose, Scope, Roles, Steps (environment setup, tool access, standards review, training path assignment, first spec exercise, buddy pairing), 30/60/90 day milestones, Checklist.
- [x] T098 [P] [US3] Generate HTML companion for B08-sop-onboarding in `content/sops/B08-sop-onboarding.html`
- [x] T099 [P] [US3] Generate metadata JSON for B08-sop-onboarding in `content/metadata/B08-sop-onboarding.json` — category: sop, roles: [engineering-manager, scrum-master], branch: 8, phase: 2
- [x] T100 [P] [US3] Generate DOCX for B08-sop-incident-response: Incident Response SOP in `content/sops/B08-sop-incident-response.docx` — SOP: Purpose, Scope, Severity Levels, Roles (incident commander, responders, comms lead), Process Steps (detect → triage → mitigate → resolve → postmortem), AI-generated code incident handling (special considerations), Checklist.
- [x] T101 [P] [US3] Generate HTML companion for B08-sop-incident-response in `content/sops/B08-sop-incident-response.html`
- [x] T102 [P] [US3] Generate metadata JSON for B08-sop-incident-response in `content/metadata/B08-sop-incident-response.json` — category: sop, roles: [developer, engineering-manager, support], branch: 8, phase: 2
- [x] T103 [P] [US3] Generate DOCX for B08-tpl-retro: Retrospective Template in `content/sops/B08-tpl-retro.docx` — Template: Sprint Info [PLACEHOLDER], What Went Well, What Didn't, Action Items, AI-Era Retro Prompts (spec quality review, AI tool effectiveness, hallucination incidents), Metrics Snapshot.
- [x] T104 [P] [US3] Generate HTML companion for B08-tpl-retro in `content/sops/B08-tpl-retro.html`
- [x] T105 [P] [US3] Generate metadata JSON for B08-tpl-retro in `content/metadata/B08-tpl-retro.json` — category: template, roles: [scrum-master, engineering-manager], branch: 8, phase: 2
- [x] T106 [US3] Validate all M08 DOCX files via `python scripts/office/validate.py content/sops/B08-sop-project-bootstrap.docx content/sops/B08-sop-onboarding.docx content/sops/B08-sop-incident-response.docx content/sops/B08-tpl-retro.docx`
- [x] T107 Update PLATFORM_MASTER_TRACKER.md — mark all M04 and remaining M08 rows complete

**Checkpoint**: Execution framework complete (Wave 2). Portal shows 47 items. Teams have standards, governance, templates, testing, and SOPs.

---

## Phase 7: User Story 3 — Team Lead Onboards Using Training (Priority: P2) — Wave 3: M06, M07, M09

**Goal**: Publish process change guides, role-specific training modules, and tooling setup guides so team leads can onboard members and teams can adopt the SDD workflow.

**Independent Test**: Developer Training module appears on portal, renders inline, contains structured learning path with exercises and "What's Changing for Your Role" section.

### Implementation — M06 Process (3 items)

- [x] T108 [P] [US3] Generate DOCX for B06-process-ceremony-changes: Process & Ceremony Changes Guide in `content/sops/B06-process-ceremony-changes.docx` — Guide: What ceremonies change with SDD (standup, planning, review, retro), New ceremonies (spec review, AI code review), Removed ceremonies, Transition plan. "Before" vs. "After" for each ceremony.
- [x] T109 [P] [US3] Generate HTML companion for B06-process-ceremony-changes in `content/sops/B06-process-ceremony-changes.html`
- [x] T110 [P] [US3] Generate metadata JSON for B06-process-ceremony-changes in `content/metadata/B06-process-ceremony-changes.json` — category: knowledge-base, roles: [scrum-master, engineering-manager], branch: 6, phase: 3
- [x] T111 [P] [US3] Generate DOCX for B06-sprint-model-sdd: SDD Sprint Model Guide in `content/sops/B06-sprint-model-sdd.docx` — Guide: Traditional sprint model vs. SDD sprint model, Sprint structure (spec days, implement days, review days), Velocity recalibration, Story point estimation with AI, Sprint capacity planning.
- [x] T112 [P] [US3] Generate HTML companion for B06-sprint-model-sdd in `content/sops/B06-sprint-model-sdd.html`
- [x] T113 [P] [US3] Generate metadata JSON for B06-sprint-model-sdd in `content/metadata/B06-sprint-model-sdd.json` — category: knowledge-base, roles: [scrum-master, product-owner, engineering-manager], branch: 6, phase: 3
- [x] T114 [P] [US3] Generate DOCX for B06-dor-dod-sdd: Definition of Ready/Done for SDD in `content/sops/B06-dor-dod-sdd.docx` — Guide: Traditional DoR/DoD vs. SDD DoR/DoD, DoR (spec complete, clarifications resolved, plan approved, tasks generated), DoD (all tasks complete, tests pass, PR reviewed, docs updated), Checklist format.
- [x] T115 [P] [US3] Generate HTML companion for B06-dor-dod-sdd in `content/sops/B06-dor-dod-sdd.html`
- [x] T116 [P] [US3] Generate metadata JSON for B06-dor-dod-sdd in `content/metadata/B06-dor-dod-sdd.json` — category: knowledge-base, roles: [scrum-master, product-owner, developer], branch: 6, phase: 3

### Implementation — M07 Training (6 items)

- [x] T117 [P] [US3] Generate DOCX for B07-training-developer: Developer Training Module in `content/training/B07-training-developer.docx` — Training: What's Changing for Developers, SDD Workflow Deep Dive (/specify → /implement), Writing Good Specs, AI-Assisted Coding Best Practices, Code Review for AI Code, Hands-On Exercises (write a spec, generate code, review output), Assessment Quiz.
- [x] T118 [P] [US3] Generate HTML companion for B07-training-developer in `content/training/B07-training-developer.html`
- [x] T119 [P] [US3] Generate metadata JSON for B07-training-developer in `content/metadata/B07-training-developer.json` — category: training-material, roles: [developer], branch: 7, phase: 3
- [x] T120 [P] [US3] Generate DOCX for B07-training-qa: QA Engineer Training Module in `content/training/B07-training-qa.docx` — Training: What's Changing for QA, Testing AI-Generated Code, Spec-Based Test Design, Automated vs. Manual Testing Split, Security Testing for AI Code, Hands-On Exercises, Assessment Quiz.
- [x] T121 [P] [US3] Generate HTML companion for B07-training-qa in `content/training/B07-training-qa.html`
- [x] T122 [P] [US3] Generate metadata JSON for B07-training-qa in `content/metadata/B07-training-qa.json` — category: training-material, roles: [qa], branch: 7, phase: 3
- [x] T123 [P] [US3] Generate DOCX for B07-training-ba: Business Analyst Training Module in `content/training/B07-training-ba.docx` — Training: What's Changing for BAs, Writing Requirements for AI Consumption, Spec Quality (what makes a good spec for /specify), User Story Decomposition for SDD, Acceptance Criteria That AI Can Test, Hands-On Exercises.
- [x] T124 [P] [US3] Generate HTML companion for B07-training-ba in `content/training/B07-training-ba.html`
- [x] T125 [P] [US3] Generate metadata JSON for B07-training-ba in `content/metadata/B07-training-ba.json` — category: training-material, roles: [business-analyst], branch: 7, phase: 3
- [x] T126 [P] [US3] Generate DOCX for B07-training-pm: Product Owner Training Module in `content/training/B07-training-pm.docx` — Training: What's Changing for POs, Prioritization in AI-Accelerated Delivery, Spec Review (PO's role), Velocity & Estimation Changes, Roadmap Planning with SDD, Hands-On Exercises.
- [x] T127 [P] [US3] Generate HTML companion for B07-training-pm in `content/training/B07-training-pm.html`
- [x] T128 [P] [US3] Generate metadata JSON for B07-training-pm in `content/metadata/B07-training-pm.json` — category: training-material, roles: [product-owner], branch: 7, phase: 3
- [x] T129 [P] [US3] Generate DOCX for B07-training-architect: Architect Training Module in `content/training/B07-training-architect.docx` — Training: What's Changing for Architects, Constitution Design (L1–L3), Standards Authoring for AI Enforcement, Domain Pattern Catalog Maintenance, Tech Debt in AI Era, Architecture Review for AI Code, Hands-On Exercises.
- [x] T130 [P] [US3] Generate HTML companion for B07-training-architect in `content/training/B07-training-architect.html`
- [x] T131 [P] [US3] Generate metadata JSON for B07-training-architect in `content/metadata/B07-training-architect.json` — category: training-material, roles: [architect], branch: 7, phase: 3
- [x] T132 [P] [US3] Generate DOCX for B07-training-scrum-master: Scrum Master Training Module in `content/training/B07-training-scrum-master.docx` — Training: What's Changing for Scrum Masters, SDD Ceremony Changes, Facilitating Spec Reviews, Sprint Model Adjustments, Team Dynamics with AI Tools, Measuring SDD Adoption, Hands-On Exercises.
- [x] T133 [P] [US3] Generate HTML companion for B07-training-scrum-master in `content/training/B07-training-scrum-master.html`
- [x] T134 [P] [US3] Generate metadata JSON for B07-training-scrum-master in `content/metadata/B07-training-scrum-master.json` — category: training-material, roles: [scrum-master], branch: 7, phase: 3

### Implementation — M09 Tooling (3 items)

- [x] T135 [P] [US3] Generate DOCX for B09-tooling-cursor-setup: Cursor IDE Setup Guide in `content/tooling/B09-tooling-cursor-setup.docx` — Tool guide: Prerequisites, Installation, Configuration (extensions, settings, AI model selection), Workspace Setup, SDD Workflow Integration (how Cursor reads specs, generates code), Tips & Tricks, Troubleshooting.
- [x] T136 [P] [US3] Generate HTML companion for B09-tooling-cursor-setup in `content/tooling/B09-tooling-cursor-setup.html`
- [x] T137 [P] [US3] Generate metadata JSON for B09-tooling-cursor-setup in `content/metadata/B09-tooling-cursor-setup.json` — category: tool-guide, roles: [developer, architect], branch: 9, phase: 3
- [x] T138 [P] [US3] Generate DOCX for B09-tooling-speckit-setup: SpecKit Setup Guide in `content/tooling/B09-tooling-speckit-setup.docx` — Tool guide: Prerequisites, Installation (Claude Code CLI, SpecKit commands), Project Initialization, Command Reference (/specify, /clarify, /plan, /tasks, /implement), Constitution Setup, Troubleshooting.
- [x] T139 [P] [US3] Generate HTML companion for B09-tooling-speckit-setup in `content/tooling/B09-tooling-speckit-setup.html`
- [x] T140 [P] [US3] Generate metadata JSON for B09-tooling-speckit-setup in `content/metadata/B09-tooling-speckit-setup.json` — category: tool-guide, roles: [developer, architect, scrum-master], branch: 9, phase: 3
- [x] T141 [P] [US3] Generate DOCX for B09-tooling-cicd-setup: CI/CD Pipeline Setup Guide in `content/tooling/B09-tooling-cicd-setup.docx` — Tool guide: Prerequisites, Pipeline Architecture, Gate Configuration (lint, test, coverage, security, spec validation), Branch Strategy Integration, Deployment Automation, Monitoring, Troubleshooting.
- [x] T142 [P] [US3] Generate HTML companion for B09-tooling-cicd-setup in `content/tooling/B09-tooling-cicd-setup.html`
- [x] T143 [P] [US3] Generate metadata JSON for B09-tooling-cicd-setup in `content/metadata/B09-tooling-cicd-setup.json` — category: tool-guide, roles: [developer, architect, release-manager], branch: 9, phase: 3
- [x] T144 [US3] Validate all Wave 3 DOCX files via `python scripts/office/validate.py content/sops/B06-*.docx content/training/B07-*.docx content/tooling/B09-*.docx`
- [x] T145 [US3] Update PLATFORM_MASTER_TRACKER.md — mark all M06 process, M07, and M09 rows complete

**Checkpoint**: Enablement complete (Wave 3). Portal shows 59 items. Teams can be onboarded and trained.

---

## Phase 8: User Story 5 — Manager Tracks Adoption & KPIs (Priority: P3) — Wave 4: M10–M14

**Goal**: Publish adoption, risk, change management, cost, and KPI content so engineering managers can plan and measure enterprise-wide SDD rollout.

**Independent Test**: KPI Definitions document appears on portal, renders inline, contains measurable metrics with collection methods and targets.

### Implementation — M10 Adoption (3 items)

- [x] T146 [P] [US5] Generate DOCX for B10-adoption-pilot-playbook: Pilot Selection & Rollout Playbook in `content/adoption/B10-adoption-pilot-playbook.docx` — Playbook: Executive Summary, Pilot Selection Criteria (team readiness, project complexity, risk appetite), Pilot Execution Plan, Success Metrics, Rollout Strategy (pilot → wave → enterprise), Communication Templates, Lessons Learned Template.
- [x] T147 [P] [US5] Generate HTML companion for B10-adoption-pilot-playbook in `content/adoption/B10-adoption-pilot-playbook.html`
- [x] T148 [P] [US5] Generate metadata JSON for B10-adoption-pilot-playbook in `content/metadata/B10-adoption-pilot-playbook.json` — category: playbook, roles: [engineering-manager, product-owner], branch: 10, phase: 4
- [x] T149 [P] [US5] Generate DOCX for B10-adoption-cop-charter: Community of Practice Charter in `content/adoption/B10-adoption-cop-charter.docx` — Charter: Purpose, Membership, Meeting Cadence, Knowledge Sharing Format, Success Metrics, Roles (chair, facilitator, members), Activities (demos, pattern reviews, retros).
- [x] T150 [P] [US5] Generate HTML companion for B10-adoption-cop-charter in `content/adoption/B10-adoption-cop-charter.html`
- [x] T151 [P] [US5] Generate metadata JSON for B10-adoption-cop-charter in `content/metadata/B10-adoption-cop-charter.json` — category: knowledge-base, roles: [engineering-manager, scrum-master], branch: 10, phase: 4
- [x] T152 [P] [US5] Generate DOCX for B10-adoption-maturity-model: SDD Maturity Model in `content/adoption/B10-adoption-maturity-model.docx` — Assessment: Maturity Levels (1-Ad Hoc, 2-Emerging, 3-Defined, 4-Managed, 5-Optimizing), Assessment Criteria per level (governance, specs, testing, AI usage, culture), Scoring Rubric, Self-Assessment Worksheet, Improvement Roadmap Template.
- [x] T153 [P] [US5] Generate HTML companion for B10-adoption-maturity-model in `content/adoption/B10-adoption-maturity-model.html`
- [x] T154 [P] [US5] Generate metadata JSON for B10-adoption-maturity-model in `content/metadata/B10-adoption-maturity-model.json` — category: assessment, roles: [engineering-manager, architect], branch: 10, phase: 4

### Implementation — M11 Risk (1 item)

- [x] T155 [P] [US5] Generate DOCX for B11-risk-register: Risk Register & Mitigation Playbook in `content/risk/B11-risk-register.docx` — Playbook: Risk Categories (technical, organizational, process, people, AI-specific), Risk Register Template (ID, description, probability, impact, mitigation, owner, status), AI-Specific Risks (hallucination, IP leakage, over-reliance, skill atrophy), Mitigation Strategies, Monitoring Cadence.
- [x] T156 [P] [US5] Generate HTML companion for B11-risk-register in `content/risk/B11-risk-register.html`
- [x] T157 [P] [US5] Generate metadata JSON for B11-risk-register in `content/metadata/B11-risk-register.json` — category: playbook, roles: [engineering-manager, architect, product-owner], branch: 11, phase: 4

### Implementation — M12 Change Management (3 items)

- [x] T158 [P] [US5] Generate DOCX for B12-change-comms-plan: Change Communications Plan in `content/change-mgmt/B12-change-comms-plan.docx` — Plan: Stakeholder Map, Key Messages per Audience (executives, managers, developers, QA), Communication Channels, Timeline, FAQ, Resistance Handling Strategies, Feedback Loop.
- [x] T159 [P] [US5] Generate HTML companion for B12-change-comms-plan in `content/change-mgmt/B12-change-comms-plan.html`
- [x] T160 [P] [US5] Generate metadata JSON for B12-change-comms-plan in `content/metadata/B12-change-comms-plan.json` — category: knowledge-base, roles: [engineering-manager, product-owner], branch: 12, phase: 4
- [x] T161 [P] [US5] Generate DOCX for B12-change-stakeholder-deck: Stakeholder Presentation Deck in `content/change-mgmt/B12-change-stakeholder-deck.docx` — Deck content as DOCX: Executive Summary, Problem Statement, SDD Value Proposition, ROI Projections, Timeline, Risk Mitigation, Ask/Next Steps. (Note: DOCX format with presentation-style layout; can be adapted to PPTX later.)
- [x] T162 [P] [US5] Generate HTML companion for B12-change-stakeholder-deck in `content/change-mgmt/B12-change-stakeholder-deck.html`
- [x] T163 [P] [US5] Generate metadata JSON for B12-change-stakeholder-deck in `content/metadata/B12-change-stakeholder-deck.json` — category: knowledge-base, roles: [engineering-manager, product-owner], branch: 12, phase: 4
- [x] T164 [P] [US5] Generate DOCX for B12-change-career-paths: AI-Era Career Path Guide in `content/change-mgmt/B12-change-career-paths.docx` — Guide: How AI Changes Each Role, New Skills Required, Career Progression Frameworks (IC track, management track), Upskilling Roadmaps, Role Evolution (from coder to spec author, from tester to quality engineer), Growth Opportunities.
- [x] T165 [P] [US5] Generate HTML companion for B12-change-career-paths in `content/change-mgmt/B12-change-career-paths.html`
- [x] T166 [P] [US5] Generate metadata JSON for B12-change-career-paths in `content/metadata/B12-change-career-paths.json` — category: knowledge-base, roles: [all-roles], branch: 12, phase: 4

### Implementation — M13 Cost (1 item)

- [x] T167 [P] [US5] Generate DOCX for B13-cost-framework: Cost & Investment Framework in `content/cost/B13-cost-framework.docx` — Framework: Investment Categories (tooling, training, process change, productivity dip), ROI Calculation Methodology, Cost of Inaction Analysis, Break-Even Timeline, Budget Template, Vendor Cost Comparison Framework, Total Cost of Ownership Model.
- [x] T168 [P] [US5] Generate HTML companion for B13-cost-framework in `content/cost/B13-cost-framework.html`
- [x] T169 [P] [US5] Generate metadata JSON for B13-cost-framework in `content/metadata/B13-cost-framework.json` — category: knowledge-base, roles: [engineering-manager, product-owner], branch: 13, phase: 4

### Implementation — M14 KPIs (2 items)

- [x] T170 [P] [US5] Generate DOCX for B14-kpi-definitions: KPI Definitions & Measurement Guide in `content/kpis/B14-kpi-definitions.docx` — Guide: KPI Categories (velocity, quality, developer experience, adoption), Each KPI: Name, Definition, Formula, Data Source, Collection Cadence, Target, Baseline, Owner. AI-Specific KPIs (spec-to-code ratio, AI acceptance rate, hallucination rate, rework rate).
- [x] T171 [P] [US5] Generate HTML companion for B14-kpi-definitions in `content/kpis/B14-kpi-definitions.html`
- [x] T172 [P] [US5] Generate metadata JSON for B14-kpi-definitions in `content/metadata/B14-kpi-definitions.json` — category: knowledge-base, roles: [engineering-manager, scrum-master], branch: 14, phase: 4
- [x] T173 [P] [US5] Generate DOCX for B14-kpi-dashboard-spec: KPI Dashboard Specification in `content/kpis/B14-kpi-dashboard-spec.docx` — Spec: Dashboard Purpose, Audience, KPIs to Display, Visualization Types, Data Sources, Refresh Cadence, Drill-Down Requirements, Alert Thresholds, Executive vs. Team Views.
- [x] T174 [P] [US5] Generate HTML companion for B14-kpi-dashboard-spec in `content/kpis/B14-kpi-dashboard-spec.html`
- [x] T175 [P] [US5] Generate metadata JSON for B14-kpi-dashboard-spec in `content/metadata/B14-kpi-dashboard-spec.json` — category: knowledge-base, roles: [engineering-manager, product-owner], branch: 14, phase: 4
- [x] T176 [US5] Validate all Wave 4 DOCX files via `python scripts/office/validate.py content/adoption/B10-*.docx content/risk/B11-*.docx content/change-mgmt/B12-*.docx content/cost/B13-*.docx content/kpis/B14-*.docx`
- [x] T177 [US5] Update PLATFORM_MASTER_TRACKER.md — mark all M10–M14 rows complete

**Checkpoint**: Scale & Measure complete (Wave 4). Portal shows 69 items. Enterprise rollout content is available.

---

## Phase 9: User Story 6 — UX Designer Runs Pre-SDD Design (Priority: P2) — Wave 5: M-UX

**Goal**: Publish 4 How-To guides for the pre-SDD design process so UX designers can produce DesignBriefs that feed into /specify.

**Independent Test**: UX Research guide appears on portal, follows How-To structure (What you'll produce, When, Who, Steps, AI Pitfalls, Handoff Checklist), renders inline.

### Implementation — M-UX (4 items)

- [x] T178 [P] [US6] Generate DOCX for B-UX-01-ux-research-guide: UX Research & Discovery How-To in `content/ux/B-UX-01-ux-research-guide.docx` — How-To: Output (research brief with personas, journey maps, problem statement), When (before any spec work), Who (UX designer + PM), Steps (stakeholder interviews, user research, competitive analysis, synthesis) with AI-assist tips per step, AI Pitfalls (5 items), Handoff Checklist.
- [x] T179 [P] [US6] Generate HTML companion for B-UX-01-ux-research-guide in `content/ux/B-UX-01-ux-research-guide.html`
- [x] T180 [P] [US6] Generate metadata JSON for B-UX-01-ux-research-guide in `content/metadata/B-UX-01-ux-research-guide.json` — category: how-to, roles: [ux-designer, product-owner, business-analyst], branch: 16, phase: 0
- [x] T181 [P] [US6] Generate DOCX for B-UX-02-ia-wireframing-guide: IA & Wireframing How-To in `content/ux/B-UX-02-ia-wireframing-guide.docx` — How-To: Output (sitemap, user flows, lo-fi wireframes), When (after research, before UI design), Who (UX designer), Steps (information architecture, flow mapping, wireframe creation, usability testing) with AI-assist tips, AI Pitfalls, Handoff Checklist.
- [x] T182 [P] [US6] Generate HTML companion for B-UX-02-ia-wireframing-guide in `content/ux/B-UX-02-ia-wireframing-guide.html`
- [x] T183 [P] [US6] Generate metadata JSON for B-UX-02-ia-wireframing-guide in `content/metadata/B-UX-02-ia-wireframing-guide.json` — category: how-to, roles: [ux-designer, developer], branch: 16, phase: 0
- [x] T184 [P] [US6] Generate DOCX for B-UX-03-ai-ui-design-guide: AI-Assisted UI Design How-To in `content/ux/B-UX-03-ai-ui-design-guide.docx` — How-To: Output (hi-fi mockups, design system usage documentation), When (after wireframes approved), Who (UX designer), Steps (design system selection, AI-generated layouts, component design, interaction patterns, design review) with AI-assist tips, AI Pitfalls (5 items: hallucinated components, inconsistent spacing, accessibility violations, brand deviation, over-designed states), Handoff Checklist.
- [x] T185 [P] [US6] Generate HTML companion for B-UX-03-ai-ui-design-guide in `content/ux/B-UX-03-ai-ui-design-guide.html`
- [x] T186 [P] [US6] Generate metadata JSON for B-UX-03-ai-ui-design-guide in `content/metadata/B-UX-03-ai-ui-design-guide.json` — category: how-to, roles: [ux-designer, developer], branch: 16, phase: 0
- [x] T187 [P] [US6] Generate DOCX for B-UX-04-design-briefs-guide: DesignBriefs Folder Structure How-To in `content/ux/B-UX-04-design-briefs-guide.docx` — How-To: Output (DesignBriefs/ folder with /ux, /research, /requirements, /design-system subdirs), When (after UI design, before /specify), Who (UX designer + BA), Steps (folder creation, artifact placement, spec linkage, validation) with AI-assist tips, AI Pitfalls, Handoff Checklist.
- [x] T188 [P] [US6] Generate HTML companion for B-UX-04-design-briefs-guide in `content/ux/B-UX-04-design-briefs-guide.html`
- [x] T189 [P] [US6] Generate metadata JSON for B-UX-04-design-briefs-guide in `content/metadata/B-UX-04-design-briefs-guide.json` — category: how-to, roles: [ux-designer, business-analyst, product-owner], branch: 16, phase: 0
- [x] T190 [US6] Validate all M-UX DOCX files via `python scripts/office/validate.py content/ux/B-UX-*.docx`
- [x] T191 [US6] Update PLATFORM_MASTER_TRACKER.md — mark all M-UX rows complete

**Checkpoint**: UX pre-SDD content complete (Wave 5). Portal shows 73 items. Full content library published.

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, cross-references, and portal integration

- [x] T192 Verify all `related` fields in metadata JSON files point to valid, published slugs — update cross-references across all 55+ new items
- [x] T193 Run portal build pipeline (`npm run prebuild`) to verify all new metadata is discovered and catalog.json is generated correctly
- [x] T194 Verify search index (`npm run build-search-index`) includes all new items with correct titles, descriptions, and tags
- [x] T195 [P] Spot-check 5 representative HTML companions (one per document type: standard, SOP, template, training, how-to) — verify they render correctly standalone in a browser
- [x] T196 [P] Update `config/info-map.json` to include new items in the content hierarchy (if requested)
- [x] T197 [P] Update `config/learning-paths.json` to add new learning path entries (if requested)
- [x] T198 Final review of PLATFORM_MASTER_TRACKER.md — verify all rows marked complete match published metadata files

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup — establishes generation patterns
- **US1 Standards (Phase 3)**: Depends on Phase 2 — first content generation wave
- **US2 Governance (Phase 4)**: Depends on Phase 2 — can run in parallel with Phase 3
- **US4 Templates (Phase 5)**: Depends on Phase 2 — can run in parallel with Phases 3–4
- **US1 Testing+SOPs (Phase 6)**: Depends on Phase 2 — can run in parallel with Phases 3–5
- **US3 Training (Phase 7)**: Should run after Phases 3–6 (training references standards, templates, SOPs)
- **US5 Scale (Phase 8)**: Can run in parallel with Phase 7 (independent content)
- **US6 UX (Phase 9)**: Can run in parallel with Phases 7–8 (independent content)
- **Polish (Phase 10)**: Depends on all content phases being complete

### User Story Dependencies

- **US1 (Standards + Testing + SOPs)**: No dependencies on other stories — foundation
- **US2 (Governance)**: No dependencies — parallel with US1
- **US4 (Templates)**: No dependencies — parallel with US1/US2
- **US3 (Training)**: Soft dependency on US1 + US2 + US4 (references their content, but can be written independently)
- **US5 (Scale)**: No dependencies on other stories (programme management is standalone)
- **US6 (UX)**: No dependencies on other stories (upstream of SDD, independent scope)

### Within Each Content Item

1. Generate DOCX script → Run script → Validate DOCX
2. Generate HTML companion (can parallel with DOCX validation)
3. Generate metadata JSON (after file paths confirmed)
4. Update tracker

### Parallel Opportunities

- All items within a wave marked [P] can be generated in parallel (different files, no dependencies)
- Waves 1a (US1 Standards) and 1b (US2 Governance) can run in parallel
- Wave 2a (US4 Templates) can run in parallel with Wave 2b (Testing + SOPs)
- Waves 3, 4, and 5 can all run in parallel
- Within each item: DOCX and HTML companion generation can run in parallel

---

## Parallel Example: Wave 1a (M01 Standards)

```bash
# All 8 standards can be generated in parallel (different files):
Task: "Generate B01-ui-ux-standards DOCX in content/standards/"
Task: "Generate B01-api-standards DOCX in content/standards/"
Task: "Generate B01-data-standards DOCX in content/standards/"
Task: "Generate B01-security-standards DOCX in content/standards/"
Task: "Generate B01-observability-standards DOCX in content/standards/"
Task: "Generate B01-error-handling-standards DOCX in content/standards/"
Task: "Generate B01-devops-standards DOCX in content/standards/"
Task: "Generate B01-ai-ml-standards DOCX in content/standards/"

# Then all HTML companions in parallel:
Task: "Generate B01-ui-ux-standards HTML in content/standards/"
Task: "Generate B01-api-standards HTML in content/standards/"
# ... etc.
```

---

## Implementation Strategy

### MVP First (Wave 1 Only — Phases 3–4)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational patterns
3. Complete Phase 3: M01 Standards (8 items)
4. Complete Phase 4: M02 Governance + M05 CI (6 items)
5. **STOP and VALIDATE**: 14 new items published, portal shows 30 items
6. Verify all items appear on Explore, search works, filters work

### Incremental Delivery

1. Wave 1 → Foundation ready (30 items) → Validate
2. Wave 2 → Execution framework (47 items) → Validate
3. Wave 3 → Enablement ready (59 items) → Validate
4. Wave 4 → Enterprise rollout ready (69 items) → Validate
5. Wave 5 → Full library (73 items) → Final validation

### Parallel Generation Strategy

With Claude Code generating content:

1. Generate all items within a wave in parallel (they target different files)
2. Validate all DOCX files in batch after wave completes
3. Generate all metadata JSON files after validation passes
4. Update tracker once per wave (not per item)

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each wave is independently deliverable — partial completion still adds value
- DOCX generation scripts are one-off (not kept in repo long-term)
- HTML companions must use inline styles only — no external CSS
- Metadata JSON must validate against Zod schema in `src/lib/schemas/content-item.ts`
- All hex colors in DOCX generation must NOT have `#` prefix
- Table widths must use `WidthType.DXA`, never `WidthType.PERCENTAGE`
