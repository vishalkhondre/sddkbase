# Contract: Conformance Pack Contents

**Feature**: `002-system-design-conformance`  
**Consumers**: Standards/engineering leads, security/platform reviewers, auditors  
**Format**: Markdown under `specs/002-system-design-conformance/` (versioned with git)

## Required documents

| Document | Purpose | Satisfies (spec) |
|----------|---------|------------------|
| `baseline.md` | Git commit/tag + external doc ID/version or `N/A` | FR-001 |
| `traceability-matrix.md` | Rows: requirement → verification → status | FR-002, FR-003 |
| `gap-register.md` | Gap records per `data-model.md` | FR-002 |
| `waiver-log.md` | Waiver records; dual approvers for must-fix | FR-003, FR-010, FR-011 |
| `script-inventory.md` | Third-party runtime script list or explicit **none** | FR-014, User Story 3 |
| `accessibility-bar.md` | `standard_defined` vs `wcag_2_1_aa_default` + theme list | FR-012, FR-013 |
| `architecture-overview.md` | Module map + content pipeline diagram (Mermaid OK) | User Story 4, SC-004 |
| `ops-checklist.md` | Security & operations reviewer checklist (pass / waived / N/A) | SC-003 |
| `walkthrough-record.md` | SC-004 timed walkthrough (`duration_minutes`, `walkthrough_complete`) | SC-004 |
| `conformance-summary.md` | Final sign-off narrative (produced at milestone end) | FR-010 |

## Ordering rules

1. **Baseline** MUST be recorded before gap severity is finalized for a cycle.  
2. **Traceability matrix** MUST reference the same `git_commit` / `external_doc_version` as `baseline.md`.  
3. **Waiver** MUST NOT close a `must_fix` gap without two approver fields populated (see `data-model.md`).  
4. **Script inventory** MUST be regenerated after each production-bound build (or automated in CI as artifact).

## Out of scope for this contract

- Tooling that generates PDFs or uploads to a GRC system (optional follow-on).  
- Non-English translations of the pack.
