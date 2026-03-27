# Research: Enterprise Content Generation

**Date**: 2026-03-27 | **Branch**: `004-enterprise-content-gen`

## R1: Content Structure Patterns (from existing published items)

**Decision**: Follow the exact patterns established by the 16 published items in M15 and M06.

**Rationale**: The existing content provides proven templates for each content type. Deviating would create inconsistency across the portal.

**Findings from existing content**:

- **DOCX standards** (e.g., B15-sdd-overview): Cover block → H1 title → sections with H2/H3 → callout boxes → tables → footer. Uses Trebuchet MS for headers, Calibri for body.
- **HTML companions** (e.g., B15-sdd-overview.html): Self-contained inline-style HTML. Teal header bar → meta bar → content sections → footer. Max-width 860px.
- **Interactive slides** (e.g., phase1-requirements.html): Full-viewport dark-bg slides with JS navigation. Self-contained, no dependencies.
- **Metadata JSON** (e.g., B15-sdd-overview.json): Uses `branch` field (not `module`), `source: "engineering-platform"`, `author: "Platform Engineering"`.

**Alternatives considered**: Creating a reusable DOCX generation library — rejected per Simplicity principle. Each generation script is standalone and simple.

## R2: Module-to-Directory Mapping Validation

**Decision**: Use the directory mapping from CLAUDE.md Section 7 exactly.

**Rationale**: The portal build pipeline (`sync-public-content.mjs`) copies from these directories. Using different paths would break content serving.

**Key mapping confirmations**:
- M01 → `content/standards/`
- M02 → `content/governance/`
- M03 → `content/templates/` (but patterns go to `content/patterns/`)
- M04 → `content/testing/`
- M05 → `content/standards/` (shares with M01)
- M06 → `content/sops/` (process docs, not slides — slides already in `content/slides/`)
- M07 → `content/training/`
- M08 → `content/sops/`
- M09 → `content/tooling/`
- M10 → `content/adoption/`
- M11 → `content/risk/`
- M12 → `content/change-mgmt/`
- M13 → `content/cost/`
- M14 → `content/kpis/`
- M-UX → `content/ux/`

## R3: Metadata Schema Field — "branch" vs "module"

**Decision**: Use `branch` field (integer) in metadata JSON, not `module`.

**Rationale**: The Zod schema in `src/lib/schemas/content-item.ts` uses `branch` as the field name. The CLAUDE.md spec says `module` but the actual portal code reads `branch`. The code is authoritative.

**For M-UX items**: The schema expects an integer for `branch`. M-UX items will need a numeric branch number. Checking `config/branches.json` for whether a UX branch exists.

**Alternatives considered**: Adding a new string-based `module` field — rejected because it would require portal code changes (out of scope).

## R4: "Before and After" Narrative Approach

**Decision**: Every content document includes a structured comparison section titled "Traditional SDLC vs. AI-Accelerated SDD" near the beginning of the document (after Overview/Purpose, before detailed content).

**Rationale**: The user's core requirement is helping teams understand the shift. A dedicated section makes this comparison scannable and consistent across all documents.

**Format for each document type**:
- **Standards**: Table showing "Traditional Approach" vs. "SDD Approach" for each standard area
- **SOPs**: "Before" (manual steps, tribal knowledge) vs. "After" (AI-assisted, spec-driven) for each process step
- **Templates**: Callout explaining how the template integrates with AI tooling (/specify, Cursor)
- **Training**: Each module opens with "What's changing for your role" section
- **Guides**: Side-by-side workflow comparison (old manual process vs. new AI-assisted process)

## R5: Content Item Count Reconciliation

**Decision**: Target 55 new items across Waves 1–5, for a total of 71 published items (16 existing + 55 new).

**Breakdown**:

| Wave | Module(s) | New items | Running total |
|------|-----------|-----------|---------------|
| Existing | M15, M06, M08 | 0 (already done) | 16 |
| Wave 1 | M01, M02, M05 | 14 | 30 |
| Wave 2 | M03, M04, M08 | 17 | 47 |
| Wave 3 | M06, M07, M09 | 12 | 59 |
| Wave 4 | M10–M14 | 10 | 69 |
| Wave 5 | M-UX | 4 | 73 |

**Note**: Some items may be combined or split during generation based on content depth. The count is a target, not a hard constraint.

## R6: DOCX Generation Toolchain

**Decision**: Each content item gets its own Node.js generation script following the pattern `scripts/docx/build_{slug}.js` (run from repo root: `node scripts/docx/build_{slug}.js`). Scripts use the `docx` npm package and follow the design system rules from CLAUDE.md Section 9.

**Critical rules** (from CLAUDE.md Section 17):
1. Never use `#` prefix on hex colors
2. Never use `WidthType.PERCENTAGE`
3. Never use unicode bullet characters `•`
4. Never use `\n` — use separate Paragraph elements
5. Never use negative shadow offset values
6. Always validate with `validate.py` after generation
7. Table widths: always DXA, column widths must sum to table width
8. Cell shading: always `ShadingType.CLEAR`, never SOLID
