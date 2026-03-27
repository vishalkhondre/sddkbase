# Success Criteria → Test Matrix

**Feature**: Enterprise Content Generation — Full Module Coverage
**Branch**: `004-enterprise-content-gen`
**Purpose**: Map each success criterion to verifiable evidence per Constitution Principle II (Testing Discipline)

| SC ID | Success Criterion | Verification Type | Test / Artifact | Automated? |
|-------|-------------------|-------------------|-----------------|------------|
| SC-001 | All modules have core content published (16 → 70+) | Checklist | Count metadata files in `content/metadata/` — must be >= 70 | Yes (T193: `npm run prebuild` validates catalog) |
| SC-002 | Every item renders correctly on portal (Explore, filters, rendering pattern) | Checklist | Spot-check 5 items per wave (T195). Full build validates catalog.json (T193). | Partial (build validates metadata; rendering is visual QA) |
| SC-003 | 100% DOCX files pass validate.py | Automated test | T031, T051, T079, T093, T106, T144, T176, T190 — one validation per wave | Yes |
| SC-004 | Every DOCX item has HTML companion rendering correctly | Checklist | T195 — spot-check 5 HTML companions standalone + embedded | No (visual QA — documented in T195) |
| SC-005 | Cross-references navigate full module via related links | Checklist | T192 — verify all `related` fields point to valid slugs | Yes (script-verifiable) |
| SC-006 | Every standard/SOP/guide has "before/after" narrative | Checklist | Content review during generation — each DOCX task description includes narrative requirement | No (content review checklist) |
| SC-007 | Portal roadmap shows 100% completion across all phases | Automated test | T193 — `npm run prebuild` generates catalog.json; roadmap page computes from this | Yes (after all items published) |
| SC-008 | Every role sees 5+ items when filtering by their role | Automated test | T193 — catalog.json role counts can be verified post-build | Yes (script-verifiable) |

## Non-Automatable Criteria

Per Constitution Principle II, criteria that are inherently non-automatable must map to a documented checklist:

- **SC-002 (rendering)**: Visual QA checklist — covered by T195
- **SC-004 (HTML companions)**: Visual QA checklist — covered by T195
- **SC-006 (narrative content)**: Content review during generation — each task description specifies the narrative sections required

These checklists are retained in `specs/004-enterprise-content-gen/checklists/requirements.md` and this matrix.
