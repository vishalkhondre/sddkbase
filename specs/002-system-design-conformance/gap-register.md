# Gap register

## How to use

Record one row per gap using fields from `data-model.md` (`gap_id`, `req_id`, `category`, `severity`, `observed`, `expected`, `remediation`, `status`).

## RRDS / `design_system.md` stack audit (T007)

| gap_id | req_id | category | severity | observed | expected | remediation | status |
|--------|--------|----------|----------|----------|----------|-------------|--------|
| GAP-STACK-001 | FR-004 | ui_ux | should_fix | Reference prescribes **Vite + React Router + shadcn `@/components/ui/*` + Lucide**; portal uses **Next.js 14 App Router** and custom components (no shadcn folder). | Same UX/token rules; implementation stack may differ if standard allows host variance. | Phased alignment per `research.md`: tokens + Tailwind first (done); Radix/shadcn primitives only where gap analysis requires. | in_progress |
| GAP-STACK-002 | FR-004 | ui_ux | informational | Typography uses **Inter** via CSS; RRDS allows Inter / system stack. | Documented font stack. | None required. | closed |
| GAP-IMG-001 | FR-004 | ui_ux | should_fix | `Card.tsx` uses raw `<img>`; Next lint warns (`@next/next/no-img-element`). | Prefer `next/image` or documented exception for static export thumbnails. | Track: optimize LCP for thumbnails or suppress with documented rationale. | open |

## IA / navigation (FR-005)

_Prescribed information architecture vs `src/app/layout.tsx` and `src/app/` routes._

| gap_id | req_id | category | severity | observed | expected | remediation | status |
|--------|--------|----------|----------|----------|----------|-------------|--------|
| GAP-IA-001 | FR-005 | architecture | informational | Enterprise System Design **external** ID is **N/A** for this cycle; in-repo RRDS does not prescribe a mandatory site map for this product. | If enterprise IA is published, map nav items (`Home`, `Browse All`, `Learning Paths`) to required IA or record variance. | Record external IA when provided. | closed |

## Content & data-flow (FR-006)

| gap_id | req_id | category | severity | observed | expected | remediation | status |
|--------|--------|----------|----------|----------|----------|-------------|--------|
| GAP-DF-001 | FR-006 | data_flow | informational | Pipeline: `content/*.md` + `metadata/*.json` → `getAllContent()` / `remark` pipeline at **build** → static `out/` → **Nginx** (`docker/nginx.conf.template`). | Documented end-to-end path for maintainers. | `architecture-overview.md` + this row. | closed |

## Journeys (shell, tokens, components)

| gap_id | req_id | journey | category | severity | observed | expected | remediation | status |
|--------|--------|---------|----------|----------|----------|----------|-------------|--------|
| GAP-J-HOME | FR-004 | Home | ui_ux | should_fix | Intro + featured + categories + roles use semantic tokens and `MarkdownRenderer`. | RRDS spacing/typography/component patterns. | Token refactor (see US2 tasks); spot UX review. | closed |
| GAP-J-BROWSE | FR-004 | Browse + search/filter | ui_ux | should_fix | SearchBar, FilterPanel, Pagination aligned to tokens; client-side Flexsearch. | Standard interaction + focus order. | axe E2E + keyboard spot-check. | in_progress |
| GAP-J-CAT | FR-004 | Category listing | ui_ux | should_fix | Card grid + breadcrumbs. | Token + pattern alignment. | US2 refactor. | closed |
| GAP-J-ROLE | FR-004 | Role listing | ui_ux | should_fix | Role pages + Card grid. | Token + pattern alignment. | US2 refactor. | closed |
| GAP-J-DETAIL | FR-004 | Content detail | ui_ux | should_fix | Metadata badges, related content, learning path nav. | Token + pattern alignment. | US2 refactor. | closed |
| GAP-J-LP | FR-004 | Learning paths | ui_ux | should_fix | List + step sequence UI. | Token + pattern alignment. | US2 refactor. | closed |

## Security & operations

| gap_id | req_id | category | severity | observed | expected | remediation | status |
|--------|--------|----------|----------|----------|----------|-------------|--------|
| GAP-SEC-001 | FR-008 | security | should_fix | Baseline security headers added in `docker/nginx.conf.template` (nosniff, referrer-policy, frame, permissions-policy). Stricter **CSP** often belongs at **organizational edge** (nonces). | Headers per internal security baseline / standard. | Document edge ownership in ops checklist; extend CSP at edge if required. | in_progress |
| GAP-OPS-001 | FR-009 | operations | informational | `Dockerfile` uses `npm install` on Linux builder due to optional `fsevents` / lockfile behavior; reproducibility documented. | Auditable install path. | Prefer lockfile repair for `npm ci` when npm/platform story stabilizes. | open |
