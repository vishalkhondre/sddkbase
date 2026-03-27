# Data Model: Engineering Excellence Portal

**Branch**: `003-engineering-excellence-portal`  
**Date**: 2026-03-21  
**Source**: [spec.md](./spec.md), root [`spec.md`](../../spec.md) Section 4–5

## Entity: ContentItem (metadata record)

One JSON object per file `metadata/{slug}.json`. **Identity**: `slug` (unique; filename SHOULD match slug).

| Field | Type | Required | Validation / notes |
| ----- | ---- | -------- | ------------------- |
| title | string | yes | Non-empty |
| slug | string | yes | Matches `^B\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*$` or project-agreed pattern; unique across `metadata/` |
| description | string | yes | Non-empty; used in cards and search |
| category | CategorySlug | yes | Must exist in `config/categories.json` |
| roles | RoleSlug[] | yes | Min 1; each must exist in `config/roles.json`; `all-roles` allowed |
| branch | number | yes | Integer 1–15 |
| phase | number | yes | Integer 0–4 |
| format | enum | yes | `docx` \| `pptx` \| `html` \| `png` |
| file | string | yes | Repo-relative path under `content/` |
| status | enum | yes | `published` \| `coming-soon` |
| tags | string[] | no | When present, each value MUST exist in `config/tags.json` (**FR-020**); build fails on unknown tag in CI |
| featured | boolean | no | Must also appear in `config/featured.json` to show in hero |
| date_published | ISO date string | no | For sort “newest” |
| date_updated | ISO date string | no | Display |
| related | string[] | no | Each slug SHOULD resolve to another item |
| source | enum | no | `engineering-platform` \| `ai-sdlc-project` |
| author | string | no | **Recommended** for constitution VI alignment; warn if missing when `status === "published"` |

**Lifecycle**:

- `coming-soon`: May appear in lists; **no** download if file missing (FR-011).
- `published`: Download/embed only if file exists on disk (check at build or runtime for static file existence).

**Derived (build time)**:

- `domain` from `branch` + `config/domains.json`
- Counts: by category, role (expand `all-roles`), phase, branch, domain, published/total

## Entity: Catalog configuration

JSON files under `config/` (see root `spec.md` §5). Validated at build; **order** fields drive UI ordering.

| File | Purpose |
| ---- | ------- |
| site.json | Name, taglines, footer copy |
| categories.json | Slug, display name, order |
| roles.json | Slug, display name, label prefix, `hidden` for `all-roles` |
| domains.json | Slug, branches[], phase badge, color |
| phases.json | Phase number, name, timeline, status |
| branches.json | Branch number, name, directory, phase |
| featured.json | Ordered `slugs[]` (max 3 effective) |
| learning-paths.json | Role, title, description, `stages[]` with `slugs[]` |
| tags.json | Allowed tag ids (and optional labels); every metadata `tags[]` value MUST resolve here (**FR-020**) |

## Entity: Release bundle

Not a file — the **deployable artifact**: static `out/` + `content/` (or embedded in image) + env vars. **Validation**:

- Duplicate `slug`: last-write-wins with **console error** (spec edge case); CI SHOULD `fail` on duplicate.
- Broken `featured` / learning-path slugs: skip item, **no** build failure (spec).

## Relationships

```text
ContentItem.category → categories.json.slug
ContentItem.roles[] → roles.json.slug
ContentItem.tags[] → tags.json (when present)
ContentItem.branch → branches.json.number AND domains.json.branches[]
Learning path stages → ContentItem.slug (optional resolution)
Related[] → ContentItem.slug
```

## State transitions

All transitions are **Git-based** (commit new JSON / file). No in-app state machine.
