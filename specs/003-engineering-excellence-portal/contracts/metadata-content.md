# Contract: Metadata & Content Integration

**Branch**: `003-engineering-excellence-portal`  
**Date**: 2026-03-21

Defines the **handshake** between content authors and the portal build (see root [`spec.md`](../../../spec.md) §4).

## Delivery unit

Each catalog entry ships as:

1. **`metadata/{slug}.json`** — registration (required fields per [data-model.md](../data-model.md))  
2. **`{file}`** — artifact under `content/` (optional at first commit if `status: "coming-soon"`)

## Build-time behavior

1. Read `metadata/*.json`; parse with **Zod**; invalid files → log + skip **or** fail CI (team flag).  
2. Resolve `category`, `roles`, `branch`, `phase`, and (when present) each `tags[]` entry against `config/*.json` including **`config/tags.json`** (**FR-020**); unknown values → **error** (fail build).  
3. For `status === "published"`, if file missing → still list with **coming-soon-style** treatment OR warn — **per spec**: show as not-yet-available, no download (implementation must match FR-011).  
4. Compute aggregates (`computeCounts` equivalent) once per build.  
5. Emit optional `public/_data/*` for client search/filter payloads.  
6. Duplicate slugs: **fail** in CI recommended; spec allows last-write + warning — **plan recommends fail-closed in CI**.

## Static file URL mapping

- `file` = `content/standards/x.docx`  
- Public URL = **`/content/standards/x.docx`** when `public/content` mirrors repo `content/`

## Environment variables

| Variable | Required | Purpose |
| -------- | -------- | ------- |
| `NEXT_PUBLIC_RRDS_URL` | yes (prod) | External design system link |
| `BASE_PATH` | no | Sub-path deploy (`next.config.mjs`) |
| `NEXT_PUBLIC_SITE_NAME` | no | Optional override of `site.json` |

No other secrets in client bundle.

## Acceptance mapping (build / CI)

| Spec ID | Check |
| ------- | ----- |
| FR-005, SC-005 | Unit: `computeCounts` golden fixture |
| FR-009, SC-002 | Vitest: filter matrix on fixture |
| FR-018, SC-010 | Playwright: measure interaction latency on Explore fixture |
| FR-016, SC-008 | Axe on first-party routes only |
| FR-019, SC-003–004 | Playwright projects: chromium + msedge channel |
