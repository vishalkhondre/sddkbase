# Success criteria → verification matrix

**Feature**: Engineering Excellence Portal (`003-engineering-excellence-portal`)  
**Constitution**: KBase v1.1.0 — Principle II (automatable vs human-attested)

Each **SC** row MUST have at least one **Verification** path before release: **A** = automated test in CI, **H** = human-attested artifact (see [release-acceptance.md](./release-acceptance.md)).

| ID | Verification | Evidence location (fill per release) |
| -- | ------------ | ------------------------------------- |
| SC-001 | H | Usability session notes / recording; participant count and task time |
| SC-002 | A | `tests/explore-filters.test.ts` (T042) + `tests/fixtures/engineering-excellence/` (T041) |
| SC-003 | A | `tests/explore-url.test.ts` (T035); Playwright optional cross-browser |
| SC-004 | A | Playwright `tests/e2e/content-detail.spec.ts` + portal routes |
| SC-005 | A | `tests/computed-counts.test.ts` (T036) |
| SC-006 | A | `tests/e2e/responsive.spec.ts` (T043); supplement with manual spot-check if needed |
| SC-007 | H | Signed row in [release-acceptance.md](./release-acceptance.md) § Internal-only |
| SC-008 | A + H | `tests/e2e/a11y.spec.ts` (T038) + manual audit sign-off in release-acceptance |
| SC-009 | H | Signed row in [release-acceptance.md](./release-acceptance.md) § English-only |
| SC-010 | A | Playwright timing assertions in `tests/e2e/explore.spec.ts` (T037) |
| SC-011 | H | Signed row in [release-acceptance.md](./release-acceptance.md) § Browser matrix |

**FR spot-checks** (non-exhaustive; expand as needed):

| ID | Verification | Evidence |
| -- | ------------ | -------- |
| FR-020 (tags) | A | Metadata loader / Zod tests; invalid tag breaks CI (T006) |

_Update this table when adding new SC/FR or changing test paths._
