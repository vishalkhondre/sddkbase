# Traceability matrix

_Map each FR/SC to verification method, evidence, and status. Align `git_commit` with `baseline.md` (`dc5d6794df607c8d085e7a94f9bdb9262badcaa6`)._

| ID | Verification method | Evidence link | Status |
|----|---------------------|---------------|--------|
| FR-001 | Review `baseline.md` for `git_commit`, external pins, `recorded_at`. | `specs/002-system-design-conformance/baseline.md` | closed |
| FR-002 | Review `gap-register.md` for grouped deviations. | `specs/002-system-design-conformance/gap-register.md` | in_progress |
| FR-003 | Trace rows below + waiver structure; must-fix waivers need dual approvers in `waiver-log.md`. | `traceability-matrix.md`; `waiver-log.md` | in_progress |
| FR-004 | UX/token audit vs `reference_standards/rrxui/design_system.md`; axe E2E on six routes. | `gap-register.md`; `tests/e2e/conformance-a11y.spec.ts`; `src/app/globals.css`, `tailwind.config.ts` | in_progress |
| FR-005 | IA subsection in gap register vs `src/app` routes. | `gap-register.md` § IA; `src/app/layout.tsx` | closed |
| FR-006 | Content pipeline described vs implementation. | `architecture-overview.md` § Content loading; `src/lib/content.ts` | closed |
| FR-007 | Third-party script scan + inventory. | `script-inventory.md`; `npm run check:third-party`; `tests/e2e/conformance-external-scripts.spec.ts` | closed |
| FR-008 | Nginx template + ops checklist security rows. | `docker/nginx.conf.template`; `ops-checklist.md`; `gap-register.md` § Security | in_progress |
| FR-009 | Ops checklist completion; Docker/PORT docs. | `ops-checklist.md`; `Dockerfile` | in_progress |
| FR-010 | Conformance summary at milestone. | `specs/002-system-design-conformance/conformance-summary.md` | in_progress |
| FR-011 | Waiver log columns + unit test. | `waiver-log.md`; `tests/unit/conformance-pack-structure.test.ts` | closed |
| FR-012 | Accessibility bar documents bar type. | `accessibility-bar.md` | closed |
| FR-013 | Themes evaluated listed. | `accessibility-bar.md` § themes_evaluated | closed |
| FR-014 | Script inventory regenerated from `out/`. | `script-inventory.md`; `npm run check:third-party` | closed |
| SC-001 | **Process**: all must-fix gaps closed or dual-approved waiver before sign-off (manual). **Structure**: this row exists for audit. | `gap-register.md`; `waiver-log.md` | open |
| SC-002 | `@axe-core/playwright` on representative routes; serious/critical = 0. | `tests/e2e/conformance-a11y.spec.ts`; `accessibility-bar.md` | open |
| SC-003 | Ops checklist SC-003 section; optional `RELEASE_GATE=1` in CI. | `ops-checklist.md`; `tests/unit/conformance-pack-structure.test.ts` | in_progress |
| SC-004 | Architecture overview + timed walkthrough record. | `architecture-overview.md`; `walkthrough-record.md` | open |

### Architecture / data-flow cross-links (T031)

| ID | Evidence link (detail) |
|----|-------------------------|
| FR-006 | `architecture-overview.md` → **Content loading**, **Build and deployment**, Mermaid diagram |
| FR-007 | `architecture-overview.md` → **Search indexing** (bundle-only scripts); `script-inventory.md` |
| FR-009 | `architecture-overview.md` → **Build and deployment**; `docker/nginx.conf.template` |
