# Third-party script inventory (FR-014)

_Regenerated: 2026-03-21 · Build output: **29** HTML files under `out/` (see `npm run build`)._

Runtime **external** `<script src="https://…">` (or other non–first-party origins) in shipped HTML: **none** verified by `npm run check:third-party` (scans `out/**/*.html`).

| script_id | origin | mandate_ref / waiver_id |
|-----------|--------|-------------------------|
| NONE | `none` | `n/a` — no third-party executable scripts; all `script src` are under `/_next/static/` (first-party bundle). |

## Evidence

- Automation: `scripts/check-third-party-scripts.mjs` via `npm run check:third-party`.
- Manual spot-check: `grep` / IDE search for `script src="http` in `out/` → no matches.

_Re-run this inventory after production-bound dependency or `next.config.mjs` changes._
