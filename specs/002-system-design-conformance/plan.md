# Implementation Plan: System Design Conformance (SDD Knowledge Portal)

**Branch**: `002-system-design-conformance` | **Date**: 2026-03-21 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/002-system-design-conformance/spec.md`

## Summary

Bring the existing **Next.js 14 static-export** SDD Knowledge Portal into alignment with the **approved design standard** in `reference_standards/rrxui/` (RRDS guide: `design_system.md` plus reference UI). Work proceeds as a **conformance program**: produce a **conformance pack** (baseline pins, traceability matrix, gap register, waiver log, third-party script inventory, theme list, accessibility bar declaration), then execute **prioritized remediation** across **tokens/layout**, **shared components**, **content pipeline documentation**, **security headers / Nginx / Docker**, and **tests** mapped to spec acceptance criteria. No new product features unless the standard mandates them; no third-party scripts unless explicitly required or waived per spec.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 20+  
**Primary Dependencies**: Next.js 14 (App Router, `output: 'export'`), React 18, Tailwind CSS 3, Flexsearch, gray-matter, remark/rehype, Zod; alignment adds **CSS custom properties (HSL)** per RRDS, optional **Radix + shadcn-style** primitives where needed, **next-themes** if dark mode is in scope for documented themes  
**Storage**: Filesystem only (Markdown under `content/`, JSON under `metadata/`); conformance **artifacts** as Markdown/CSV under feature spec directory  
**Testing**: Vitest, React Testing Library, Playwright; add **@axe-core/playwright** (or equivalent) for WCAG 2.1 AA checks on the representative page set when the standard is silent on level  
**Target Platform**: Static `out/` served by **Nginx Alpine** (Docker); `BASE_PATH` / `PORT` via env  
**Project Type**: Static web application (SSG) + conformance documentation  
**Performance Goals**: Preserve existing portal targets from `001` (<2s initial load, <300ms client nav, <1s search) unless RRDS motion/weight rules dictate adjustments documented in gap register  
**Constraints**: No runtime app server; no third-party scripts in shipped HTML/JS unless standard-mandated or waiver; static export compatible; dual approval for must-fix waivers (process, not code)  
**Scale/Scope**: ~31 static routes today; **≥6 representative pages** for UX/a11y sign-off; full component surface (~15 shared components) + `globals.css` / `tailwind.config` + `docker/` + `layout.tsx` shell

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| I. Code Quality | PASS | Changes stay modular; tokens and config in theme files / env; ESLint clean. |
| II. Testing Discipline | PASS | New acceptance criteria map to Playwright (journeys, a11y), RTL where components change, Vitest for pure logic; deterministic. |
| III. User Experience Consistency | PASS | Explicit alignment to RRDS tokens + shared components; removes ad-hoc styling per constitution. |
| IV. Performance | PASS | Static export retained; bundle impact of Radix/theme libs tracked in gap/plan tasks; no third-party runtime scripts by default. |
| V. Simplicity | PASS | No backend, DB, or CMS added; reference implementation remains reference-only—portal imports **patterns/tokens**, not a second app. |
| VI. Content Discoverability | PASS | Content pipeline and vocabularies documented in conformance pack; Zod/frontmatter behavior unchanged unless gap analysis requires schema clarity. |
| VII. Deployment | PASS | Docker/Nginx remain; headers and caching aligned to standard + security checklist. |

**Gate result: ALL PASS** — no complexity tracking required.

## Project Structure

### Documentation (this feature)

```text
specs/002-system-design-conformance/
├── plan.md                 # This file
├── research.md             # Phase 0
├── data-model.md           # Phase 1 (conformance artifacts)
├── quickstart.md           # Phase 1
├── contracts/              # Phase 1
│   ├── conformance-pack.md
│   └── rrds-token-mapping.md
├── checklists/             # Existing spec quality checklist
└── tasks.md                # Phase 2 (/speckit.tasks — not created here)
```

### Source Code (repository root) — touch targets for alignment

```text
src/
├── app/                    # Layout shell, metadata, pages (IA, chrome)
├── components/             # Shared UI — primary visual conformance surface
├── lib/                    # Content, search, filters, validation, url-state
├── types/
├── app/globals.css         # RRDS-aligned CSS variables + base styles
tailwind.config.ts          # Map semantic tokens to CSS vars
reference_standards/rrxui/  # Read-only standard (design_system.md, reference app)

content/                    # Markdown + frontmatter
metadata/                   # roles, tags, tools, learning-paths
docker/
├── nginx.conf.template
Dockerfile
docker-compose.yml
public/                     # static assets
tests/                      # unit, integration, e2e (+ a11y)
```

**Structure Decision**: Single Next app at repo root (same as `001`). Conformance **documentation and registers** live under `specs/002-system-design-conformance/` so they version with the feature branch; optional later promotion to `docs/conformance/` is out of this plan’s scope.

## Phase 2 Planning Note

`/speckit.plan` ends after Phase 1 design artifacts. Implementation sequencing is **not** `tasks.md` (created by `/speckit.tasks`). Recommended implementation order for task generation:

1. **P1** — Conformance pack skeleton + gap register v1 (baseline pins, inventories).  
2. **P1** — Architecture/module map doc + content-flow diagram.  
3. **P2** — Token/theme: `globals.css`, `tailwind.config.ts`, layout typography.  
4. **P2** — Component pass (Card, filters, nav, buttons, inputs) against RRDS patterns.  
5. **P2** — Dark mode / themes **only if** documented in standard (next-themes).  
6. **P3** — Nginx headers, Docker hardening checklist, script inventory verification in CI.  
7. **Tests** — Map each user-story acceptance scenario to Playwright/Vitest/axe as applicable.

**Post-analyze update**: Foundational work in `tasks.md` is **limited to script scan + Playwright/axe wiring** so **US1** (documentation-only) is not blocked on RRDS token implementation. Automated pack-structure tests live in `tests/unit/conformance-pack-structure.test.ts`; see `spec.md` **Automated verification** table.

## Complexity Tracking

> Not applicable — constitution gate fully satisfied.
