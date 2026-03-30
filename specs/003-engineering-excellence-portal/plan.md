# Implementation Plan: Engineering Excellence Portal

**Branch**: `003-engineering-excellence-portal` | **Date**: 2026-03-21 | **Spec**: [spec.md](./spec.md)  
**Input**: Feature specification from `/specs/003-engineering-excellence-portal/spec.md` (clarifications session 2026-03-21 included)

## Summary

Deliver the **Engineering Excellence Portal**: a **static-export** Next.js app that loads a **JSON-registered catalog** (`metadata/*.json` per item) plus **config** (`config/*.json`), derives counts at build time, serves **binary/HTML artifacts** from `content/` via static hosting, and implements **Home**, **Explore** (faceted filters + URL-synced state + sub-second updates per FR-018), **content detail**, **learning paths**, and **roadmap**. Internal-only deployment (FR-015), **WCAG 2.1 AA** on first-party UI (FR-016), **English-only** (FR-017), acceptance on **Edge + Chrome** (FR-019); **controlled tags** via **`config/tags.json`** (**FR-020**).

The repository today is a **Markdown-first** knowledge portal (`src/lib/content.ts`); this plan targets the **metadata + files** model from root `spec.md`, with incremental migration (see [research.md](./research.md)).

## Technical Context

**Language/Version**: TypeScript 5.3+ (strict), Node.js 20+  
**Primary Dependencies**: Next.js 14 (App Router, `output: 'export'`), React 18, Tailwind CSS 3, Zod (schemas), Flexsearch (client search index), gray-matter/remark/rehype retained only if Markdown legacy paths remain during migration  
**Storage**: Filesystem — `metadata/*.json` (per-item registration), `config/*.json`, `content/` (artifacts); optional generated `public/_data/*.json` for index payloads  
**Testing**: Vitest (unit: filters, URL state, validation, counts), Playwright + `@axe-core/playwright` (E2E + a11y on first-party surfaces), CI `npm test` + `npm run lint`  
**Target Platform**: Static HTML/CSS/JS bundle served from **Docker** (existing `Dockerfile` / `docker-compose.yml`); Ubuntu 22.04+ compatible images  
**Project Type**: Web application (single package, `src/app` App Router)  
**Performance Goals**: Initial load within constitution **&lt; 2 s** on broadband; Explore filter/sort/search UI refresh **&lt; 1 s** for ≤ ~200 items (FR-018, SC-010); static prerender for all primary routes  
**Constraints**: No runtime CMS or app auth (FR-014); `NEXT_PUBLIC_RRDS_URL` and `BASE_PATH` via env; no secrets in image  
**Scale/Scope**: ~100–200 catalog items, 15 branches, 4 phases, 14 categories, 10 roles; client-side filter/search acceptable

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence / action |
| --------- | ------ | ------------------- |
| **I. Code quality** | Pass | ESLint + Prettier; Zod at build boundary; modules under `src/lib`, `src/components` |
| **II. Testing** | Pass | Map SC-001–SC-011 and FR-009–FR-020 to Vitest + Playwright + **`docs/sc-test-matrix.md`** (automatable vs human-attested per constitution v1.1.0) |
| **III. UX consistency** | Pass | Shared layout, nav, tokens (align with RRDS-oriented tokens from `002-system-design-conformance` where applicable); predictable breadcrumbs |
| **IV. Performance** | Pass | Static export, precomputed indices, memoized client filters; bundle analyzer optional in CI |
| **V. Simplicity** | Pass | No server runtime; avoid new heavy UI kits unless a11y gap requires shadcn/Radix primitives |
| **VI. Content discoverability** | **Pass with deviation** | Constitution requires author + dates on all content. Feature spec **FR-004** does not list `author`. **Mitigation**: add **optional** `author` to metadata Zod schema; build **warns** when `status === "published"` and `author` or `date_published` is missing; content supply backlog to fill fields (see [data-model.md](./data-model.md)). **Tags**: **FR-020** + `config/tags.json` enforce a **controlled vocabulary** (no free-form tags when `tags` is present). |
| **VII. Deployment** | Pass | Existing Docker + compose; env-driven `BASE_PATH`, `NEXT_PUBLIC_*` |

**Gate result**: **PASS** — Principle VI gap documented and mitigated via optional fields + warnings (see Complexity Tracking).

## Project Structure

### Documentation (this feature)

```text
specs/003-engineering-excellence-portal/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── routes.md
│   └── metadata-content.md
└── tasks.md              # from /speckit.tasks (not created here)
```

### Source Code (repository root)

```text
src/
├── app/                    # App Router pages (home, explore, content, learning-paths, roadmap)
├── components/             # Shared UI (layout, home, explore, content, shared)
├── lib/                    # content loaders, Zod parsers, filters, search index build, computed counts
├── types/                  # TypeScript types aligned with Zod inference
tests/                      # Vitest unit/integration
e2e/ or playwright config   # E2E + axe

config/                     # site.json, categories, roles, domains, phases, branches, featured, learning-paths, tags.json
metadata/                   # Per-item *.json (target state); may coexist during migration
content/                    # DOCX, PPTX, HTML, PNG, etc.
public/
├── content/                # Symlink or copy from ../content for static serving (see research.md)
└── _data/                  # Generated JSON (optional): search index, slim catalog for client
```

**Structure Decision**: Single Next.js app under `src/` (current repo layout). **No** separate `backend/` — static export only. Feature work extends `src/app` routes to match [contracts/routes.md](./contracts/routes.md) and replaces/augments Markdown ingestion with JSON metadata ingestion per [contracts/metadata-content.md](./contracts/metadata-content.md).

## Complexity Tracking

> Constitution **VI** vs feature spec: author not in FR-004 (**mitigated** with optional field + warnings). Tags: **FR-020** + `config/tags.json`.

| Violation / tension | Why needed | Simpler alternative rejected because |
| ------------------- | ---------- | ------------------------------------- |
| Optional `author` + warnings vs mandatory author | Spec is normative for 003; forcing author would block all legacy metadata | Warn-only + phased content supply aligns stakeholders without blocking build |
| Tags vocabulary | Resolved: **FR-020** requires `config/tags.json`; unknown tags fail CI | N/A — superseded |

## Phase 0: Research

See [research.md](./research.md) — all technical choices resolved; no remaining `NEEDS CLARIFICATION`.

## Phase 1: Design & Contracts

- [data-model.md](./data-model.md) — entities, validation, states  
- [contracts/routes.md](./contracts/routes.md) — URLs and query params  
- [contracts/metadata-content.md](./contracts/metadata-content.md) — integration contract  
- [quickstart.md](./quickstart.md) — dev, build, Docker, env  

## Constitution Check (post–Phase 1)

| Principle | Status |
| --------- | ------ |
| I–V, VII | Pass — structure and contracts support lint, tests, tokens, static perf, Docker |
| VI | Pass — data-model + build validation; **FR-020** / `config/tags.json`; author/date warnings as in Complexity Tracking |

## Phase 2

Task breakdown is **out of scope** for `/speckit.plan` — run **`/speckit.tasks`** to generate `tasks.md`.
