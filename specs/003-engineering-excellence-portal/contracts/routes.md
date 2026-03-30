# Route Contracts: Engineering Excellence Portal

**Branch**: `003-engineering-excellence-portal`  
**Date**: 2026-03-21

Static export: all HTML pre-rendered; **no** API routes in production. Client-side JS handles Explore filtering and URL sync.

## Page routes

| Route | Page | Data sources |
| ----- | ---- | ------------ |
| `/` | Home | All `metadata/*.json` + `config/*` |
| `/explore` | Explore grid | Full catalog client bundle or `public/_data/*` slice |
| `/content/[slug]` | Content detail | Single metadata record + static file check |
| `/learning-paths` | Learning path index | `config/learning-paths.json` |
| `/learning-paths/[role]` | Role learning path | Same + resolved `ContentItem` |
| `/roadmap` | Phase roadmap | Metadata + `config/phases.json` + `config/branches.json` |

**Optional**: Legacy paths (`/browse`, `/role/[id]`, `/category/[type]`) SHOULD redirect to Explore equivalents when host supports redirects; document in deployment runbook if not automatic.

## Explore query parameters

All optional; combined filters use **AND** across dimensions; within multi-select dimensions use **OR** (spec §9.1).

| Parameter | Type | Description |
| --------- | ---- | ----------- |
| category | string[] | Category slugs |
| role | string[] | Role slugs |
| phase | number \| empty | 1–4 or omitted = all |
| branch | number \| empty | 1–15 |
| domain | string | Domain slug |
| format | string[] | `docx`, `pptx`, `html`, `png` |
| status | string | `published` \| `coming-soon` \| `all` — **omit** the parameter or use empty value to mean **all** statuses |
| q | string | Search across title, description, tags |
| sort | string | `newest` \| `alpha` \| `phase` (exact tokens in impl) |

**FR-009**: Full state MUST round-trip through copy/paste of URL (SC-003).

## Static generated assets (optional)

| Path | Description |
| ---- | ----------- |
| `/_data/catalog.json` | Slim array of items for hydration |
| `/_data/search-index.json` | Flexsearch export |
| `/_data/config.json` | Merged small config for client (avoid over-fetching secrets) |

Do not expose internal-only URLs beyond `NEXT_PUBLIC_*` approved vars.

## Content detail

- Breadcrumb: Home → category label → title  
- Binary formats: link `href` to `/content/...` under `public/content`  
- HTML: iframe + “full screen” opens same URL in new tab (spec)  
- Related: max 4 from `related[]` resolving to existing slugs  

## Learning paths

- Missing slug: placeholder row; page does not error (spec US4).

## Roadmap

- Each phase links to `/explore?phase={n}` (or equivalent multi-filter convention).
