# Data Model: Conformance Artifacts (002-system-design-conformance)

This feature does not introduce a database. **Entities** are **documentation records** maintained under the feature directory (or linked git artifacts).

## Standard baseline

| Field | Type | Required | Notes |
|-------|------|----------|--------|
| `git_commit` | string (SHA) or `git_tag` | Yes | Repository state assessed (portal + `reference_standards/`). |
| `external_doc_id` | string | No | Enterprise System Design ID; use literal `N/A` when absent. |
| `external_doc_version` | string | No | Version or effective date; `N/A` when absent. |
| `recorded_at` | ISO date | Yes | When baseline was frozen for a sign-off cycle. |

## Conformance requirement (traceability row)

| Field | Type | Required | Notes |
|-------|------|----------|--------|
| `req_id` | string | Yes | Stable ID (e.g. RRDS § ref or FR-00x). |
| `source` | enum | Yes | `standard` \| `spec` \| `annex`. |
| `summary` | string | Yes | One-line obligation. |
| `applies_to_portal` | boolean | Yes | false → N/A with rationale. |
| `verification_method` | string | Yes | e.g. visual check, axe rule ID, header grep, code path. |
| `evidence_link` | string | No | Path to test name, doc section, or screenshot archive. |

## Gap record

| Field | Type | Required | Notes |
|-------|------|----------|--------|
| `gap_id` | string | Yes | e.g. GAP-001. |
| `req_id` | string | Yes | Links to requirement. |
| `category` | enum | Yes | `architecture` \| `module` \| `ui_ux` \| `data_flow` \| `integration` \| `security` \| `operations`. |
| `severity` | enum | Yes | `must_fix` \| `should_fix` \| `informational`. |
| `observed` | string | Yes | Current behavior or implementation fact. |
| `expected` | string | Yes | Standard’s expectation. |
| `remediation` | string | No | Task link or PR; empty if open. |
| `status` | enum | Yes | `open` \| `in_progress` \| `closed` \| `waived`. |

## Waiver

| Field | Type | Required | Notes |
|-------|------|----------|--------|
| `waiver_id` | string | Yes | e.g. WVR-001. |
| `gap_id` | string | Yes | Target gap(s); can list multiple. |
| `rationale` | string | Yes | Why accept risk or defer. |
| `expiry` | date or `null` | No | Null = until standard next major version, per spec edge cases. |
| `approver_engineering` | string | Yes | Name/role for must-fix. |
| `approver_security_platform` | string | Yes | Name/role for must-fix. |
| `approved_at` | ISO date | Yes | Both approvers dated. |

**Validation**: For `severity = must_fix` and `status = waived`, both approver fields and `approved_at` are mandatory.

## Third-party script inventory entry

| Field | Type | Required | Notes |
|-------|------|----------|--------|
| `script_id` | string | Yes | Stable label or `NONE`. |
| `origin` | string | Yes | `none` \| URL \| `bundle` (first-party built JS only). |
| `mandate_ref` | string | Yes | Standard clause, annex ID, or `waiver_id`; `none` if inventory is empty. |

## Theme evaluation record

| Field | Type | Required | Notes |
|-------|------|----------|--------|
| `themes_evaluated` | string[] | Yes | Subset of themes **documented** in standard; must list all in-scope for sign-off. |
| `accessibility_bar` | enum | Yes | `standard_defined` \| `wcag_2_1_aa_default`. |

## Relationships

- **Standard baseline** 1 — N **Conformance requirements** (via trace matrix).  
- **Conformance requirement** 1 — N **Gap records**.  
- **Gap record** 0 — 1 **Waiver** (when waived).  
- **Third-party script inventory** aggregates rows; independent of gaps unless waiver introduces script.
