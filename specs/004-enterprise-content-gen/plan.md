# Implementation Plan: Enterprise Content Generation — Full Module Coverage

**Branch**: `004-enterprise-content-gen` | **Date**: 2026-03-27 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/004-enterprise-content-gen/spec.md`

## Summary

Generate comprehensive content for all remaining modules (M01–M14, M-UX) of the Engineering Excellence Portal — approximately 55+ content items across governance, standards, templates, SOPs, testing, training, tooling, and programme management. Each item follows the 3-file delivery pattern (DOCX + HTML companion + metadata JSON) and auto-registers on the portal. Content emphasizes the "before and after" narrative: traditional SDLC vs. AI-accelerated SDD-driven development with agentic IDEs.

## Technical Context

**Language/Version**: Node.js (ES modules) for DOCX generation scripts; raw HTML for companions and slides
**Primary Dependencies**: `docx` npm package (DOCX generation), inline HTML/CSS (companions)
**Storage**: File system — content files written to `content/` directories, metadata to `content/metadata/`
**Testing**: `python scripts/office/validate.py {file}.docx` for DOCX validation; manual visual QA for HTML companions
**Target Platform**: Static file generation → consumed by Next.js static export portal
**Project Type**: Content generation pipeline (batch file production, not a running application)
**Performance Goals**: N/A — this is offline content generation, not a runtime system
**Constraints**: Must follow CLAUDE.md design system exactly; no portal code changes; all metadata must validate against Zod schema
**Scale/Scope**: ~55 new content items across 13 modules, raising total from 16 to 70+

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Applicable? | Status | Notes |
|-----------|-------------|--------|-------|
| I. Code Quality | Partially | PASS | Generation scripts are one-off but must be lint-clean. Content files are not "code" per se. |
| II. Testing Discipline | Yes | PASS | Every DOCX must pass `validate.py`. Each metadata JSON must validate against the Zod schema. Acceptance criteria map to: DOCX validation (automated), HTML rendering QA (checklist), metadata schema validation (automated). |
| III. UX Consistency | Yes | PASS | All content follows the shared design system defined in CLAUDE.md Section 9 (teal palette, font stack, callout patterns, HTML companion template). |
| IV. Performance | N/A | PASS | Content generation is offline. Portal performance is unchanged (static export). |
| V. Simplicity | Yes | PASS | Each content item is a standalone 3-file unit. No abstractions or frameworks beyond the `docx` npm package. |
| VI. Content Discoverability | Yes | PASS | Every item gets structured metadata JSON with title, description, category, roles, tags from controlled vocabulary. Portal search/filter auto-discovers via catalog build pipeline. |
| VII. Deployment | N/A | PASS | No deployment changes. Content is added to the existing static export. |

**Gate result: PASS** — no violations. Proceed to Phase 0.

## Project Structure

### Documentation (this feature)

```text
specs/004-enterprise-content-gen/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Phase 0: content patterns & generation strategy
├── data-model.md        # Phase 1: content item model & module inventory
├── checklists/
│   └── requirements.md  # Spec quality checklist (complete)
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (content output directories)

```text
content/
├── metadata/            # One JSON file per content item (auto-discovered by portal)
├── standards/           # M01: 8 cross-cutting standards + 8 quick-ref cheat sheets
├── governance/          # M02: Constitution templates (L1–L3), anti-patterns, deviation workflow
├── templates/           # M03: 6 spec templates, domain pattern catalog, env config guide
├── testing/             # M04: Test strategy playbook, functional/security/performance standards
├── sops/                # M08: 5 SOPs (bootstrap, onboarding, incident, deviation, retro)
├── training/            # M07: 6 role-specific training modules
├── tooling/             # M09: Tooling setup guides (Cursor, SpecKit, CI/CD)
├── adoption/            # M10: Pilot playbook, rollout, CoP, maturity model
├── risk/                # M11: Risk register, mitigation playbook
├── change-mgmt/         # M12: Comms plan, stakeholder deck, career paths
├── cost/                # M13: Investment model, ROI, cost of inaction
├── kpis/                # M14: KPI definitions, cadence, dashboard spec
├── ux/                  # M-UX: 4 How-To guides for pre-SDD design process
├── slides/              # Interactive HTML slide decks
├── blog/                # Blog posts (existing + new)
├── diagrams/            # Diagram HTML files
├── sdd/                 # M15: SDD framework (COMPLETE — do not touch)
└── patterns/            # Domain patterns and env configs
```

**Structure Decision**: No new directories needed. All target directories are already defined in the repository structure. Content files are placed per the module map in CLAUDE.md Section 7.

## Content Generation Strategy

### Production Order (5 waves)

Content is produced in 5 priority waves matching CLAUDE.md Section 14. Each wave completes a coherent set of modules before moving to the next, ensuring downstream content can reference upstream items.

#### Wave 1 — Foundation (M01, M02, M05) — 14 items

**Why first**: Standards and governance are the root documents. Everything else references them. Without M01 standards, training materials (M07) have nothing to teach and SOPs (M08) have nothing to enforce.

| Slug | Title | Category | Dir | Format |
|------|-------|----------|-----|--------|
| B01-ui-ux-standards | UI/UX Standards | knowledge-base | standards/ | docx |
| B01-api-standards | API Standards | knowledge-base | standards/ | docx |
| B01-data-standards | Data Standards | knowledge-base | standards/ | docx |
| B01-security-standards | Security Engineering Standards | knowledge-base | standards/ | docx |
| B01-observability-standards | Observability Standards | knowledge-base | standards/ | docx |
| B01-error-handling-standards | Error Handling Standards | knowledge-base | standards/ | docx |
| B01-devops-standards | DevOps & CI/CD Standards | knowledge-base | standards/ | docx |
| B01-ai-ml-standards | AI/ML Lifecycle Standards | knowledge-base | standards/ | docx |
| B02-constitution-template-l1 | L1 Organization Constitution Template | template | governance/ | docx |
| B02-constitution-template-l2 | L2 Platform Constitution Template | template | governance/ | docx |
| B02-constitution-template-l3 | L3 Project Constitution Template | template | governance/ | docx |
| B02-governance-anti-patterns | Governance Anti-Patterns Guide | governance | governance/ | docx |
| B02-deviation-workflow | Deviation Request Workflow | sop | governance/ | docx |
| B05-ci-enforcement-gates | CI/CD Enforcement Gates Guide | knowledge-base | standards/ | docx |

**Each M01 standard produces 2 items**: the standard document + a quick-reference cheat sheet. The cheat sheets are companion pieces embedded in the same DOCX (as a final "Quick Reference" section) rather than separate files, matching the structure described in CLAUDE.md.

#### Wave 2 — Execution (M03, M04, M08) — 17 items

**Why second**: Spec templates and SOPs are the daily-use tools. Teams need these to start running the SDD workflow.

| Slug | Title | Category | Dir | Format |
|------|-------|----------|-----|--------|
| B03-tpl-feature-spec | Feature Spec Template | template | templates/ | docx |
| B03-tpl-bugfix-spec | Bug Fix Spec Template | template | templates/ | docx |
| B03-tpl-refactor-spec | Refactor Spec Template | template | templates/ | docx |
| B03-tpl-api-spec | API Endpoint Spec Template | template | templates/ | docx |
| B03-tpl-ui-spec | UI Screen Spec Template | template | templates/ | docx |
| B03-tpl-migration-spec | Data Migration Spec Template | template | templates/ | docx |
| B03-domain-patterns | Domain Pattern Catalog | knowledge-base | patterns/ | docx |
| B03-env-config | Environment Configuration Guide | knowledge-base | patterns/ | docx |
| B03-spec-template-gallery | Spec Template Gallery | interactive-slides | slides/ | html |
| B04-test-strategy-playbook | Test Strategy Playbook | playbook | testing/ | docx |
| B04-functional-testing | Functional Testing Standards | knowledge-base | testing/ | docx |
| B04-security-testing | Security Testing Standards | knowledge-base | testing/ | docx |
| B04-performance-testing | Performance Testing Standards | knowledge-base | testing/ | docx |
| B08-sop-project-bootstrap | Project Bootstrap SOP | sop | sops/ | docx |
| B08-sop-onboarding | Team Onboarding SOP | sop | sops/ | docx |
| B08-sop-incident-response | Incident Response SOP | sop | sops/ | docx |
| B08-tpl-retro | Retrospective Template | template | sops/ | docx |

Note: `B08-tpl-deviation` is merged into `B02-deviation-workflow` (Wave 1) since it's conceptually a governance item.

#### Wave 3 — Enablement (M06, M07, M09) — 12 items

**Why third**: Training and tooling guides require standards (Wave 1) and templates (Wave 2) to exist as reference material.

| Slug | Title | Category | Dir | Format |
|------|-------|----------|-----|--------|
| B06-process-ceremony-changes | Process & Ceremony Changes Guide | knowledge-base | sops/ | docx |
| B06-sprint-model-sdd | SDD Sprint Model Guide | knowledge-base | sops/ | docx |
| B06-dor-dod-sdd | Definition of Ready/Done for SDD | knowledge-base | sops/ | docx |
| B07-training-developer | Developer Training Module | training-material | training/ | docx |
| B07-training-qa | QA Engineer Training Module | training-material | training/ | docx |
| B07-training-ba | Business Analyst Training Module | training-material | training/ | docx |
| B07-training-pm | Product Owner Training Module | training-material | training/ | docx |
| B07-training-architect | Architect Training Module | training-material | training/ | docx |
| B07-training-scrum-master | Scrum Master Training Module | training-material | training/ | docx |
| B09-tooling-cursor-setup | Cursor IDE Setup Guide | tool-guide | tooling/ | docx |
| B09-tooling-speckit-setup | SpecKit Setup Guide | tool-guide | tooling/ | docx |
| B09-tooling-cicd-setup | CI/CD Pipeline Setup Guide | tool-guide | tooling/ | docx |

#### Wave 4 — Scale & Measure (M10–M14) — 10 items

**Why fourth**: Programme management content is needed for enterprise rollout but doesn't block individual team adoption.

| Slug | Title | Category | Dir | Format |
|------|-------|----------|-----|--------|
| B10-adoption-pilot-playbook | Pilot Selection & Rollout Playbook | playbook | adoption/ | docx |
| B10-adoption-cop-charter | Community of Practice Charter | knowledge-base | adoption/ | docx |
| B10-adoption-maturity-model | SDD Maturity Model | assessment | adoption/ | docx |
| B11-risk-register | Risk Register & Mitigation Playbook | playbook | risk/ | docx |
| B12-change-comms-plan | Change Communications Plan | knowledge-base | change-mgmt/ | docx |
| B12-change-stakeholder-deck | Stakeholder Presentation Deck | knowledge-base | change-mgmt/ | docx |
| B12-change-career-paths | AI-Era Career Path Guide | knowledge-base | change-mgmt/ | docx |
| B13-cost-framework | Cost & Investment Framework | knowledge-base | cost/ | docx |
| B14-kpi-definitions | KPI Definitions & Measurement Guide | knowledge-base | kpis/ | docx |
| B14-kpi-dashboard-spec | KPI Dashboard Specification | knowledge-base | kpis/ | docx |

#### Wave 5 — UX Pre-SDD (M-UX) — 4 items

**Why last**: UX content is a new scope addition. It's valuable but doesn't block the core SDD workflow.

| Slug | Title | Category | Dir | Format |
|------|-------|----------|-----|--------|
| B-UX-01-ux-research-guide | UX Research & Discovery How-To | how-to | ux/ | docx |
| B-UX-02-ia-wireframing-guide | IA & Wireframing How-To | how-to | ux/ | docx |
| B-UX-03-ai-ui-design-guide | AI-Assisted UI Design How-To | how-to | ux/ | docx |
| B-UX-04-design-briefs-guide | DesignBriefs Folder Structure How-To | how-to | ux/ | docx |

### Per-Item Generation Pattern

Every content item follows this exact workflow:

```
1. Pre-flight: Check content/metadata/ for slug uniqueness
2. Generate DOCX: Write Node.js script using `docx` package → run → validate
3. Generate HTML companion: Inline-styles HTML per design system
4. Generate metadata JSON: content/metadata/{slug}.json
5. Update tracker: Mark row complete in PLATFORM_MASTER_TRACKER.md
6. Report: Output completion summary with file paths and rendering pattern
```

### Content Narrative Framework

Every document (regardless of type) incorporates this narrative arc:

1. **The Old Way** — How this topic was handled in traditional SDLC (manual, heavyweight, inconsistent)
2. **The Shift** — What AI-accelerated development and SDD change (automation, spec-driven, constitution-as-code)
3. **The New Way** — How to apply the new approach using AI tools (Cursor, Claude Code, SpecKit, agentic IDEs)
4. **Practical Guidance** — Actionable steps, templates, checklists that teams can use immediately

This framework ensures every content item helps readers understand not just *what* the standard/process is, but *why* it exists in the context of AI-driven development.

## Complexity Tracking

No constitution violations — table not needed.

## Post-Design Constitution Re-Check

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Code Quality | PASS | Generation scripts follow standard Node.js patterns |
| II. Testing Discipline | PASS | DOCX validation automated; HTML QA via checklist; metadata schema enforced by portal build |
| III. UX Consistency | PASS | All content uses shared design system from CLAUDE.md |
| V. Simplicity | PASS | Each item is an independent 3-file unit; no abstraction layers |
| VI. Content Discoverability | PASS | Structured metadata with controlled vocabulary tags |

**Final gate: PASS** — ready for task generation via `/speckit.tasks`.
