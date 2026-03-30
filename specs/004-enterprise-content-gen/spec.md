# Feature Specification: Enterprise Content Generation — Full Module Coverage

**Feature Branch**: `004-enterprise-content-gen`
**Created**: 2026-03-27
**Status**: Draft
**Input**: Generate comprehensive content for all modules (M01–M14, M-UX) for the Engineering Excellence Portal. This portal serves as the enterprise-wide process guideline reference, helping teams understand the shift from traditional SDLC to AI-accelerated, SDD-driven development using agentic IDEs.

## Context & Vision

The Engineering Excellence Portal is the single source of truth for how the organization builds software. Today, 16 of ~70+ planned content items are published (all in M15 SDD Framework and M06 Phase Slides). The remaining modules — covering governance, standards, spec templates, testing, SOPs, training, tooling, adoption, risk, change management, cost, KPIs, and UX design process — are not started.

This content generation effort produces the full library of standards, SOPs, playbooks, templates, guides, training materials, and interactive slides across all modules. Each item follows the 3-file delivery pattern (DOCX + HTML companion + metadata JSON) and registers automatically on the portal.

**The "before and after" narrative**: Every content item must help readers understand (a) how things worked in traditional SDLC, (b) what changes with AI-accelerated development and SDD, and (c) how to apply the new approach using AI tools and agentic IDEs like Cursor, Claude Code, and SpecKit.

### Content Scope Summary (from coverage maps)

| Zone | Modules | Items | Frequency | Status |
|------|---------|-------|-----------|--------|
| Pre-delivery (UX) | M-UX-01 to M-UX-04 | 4 How-To guides | Per feature | Not started |
| Foundation | M01 (8 standards), M02 (5 governance), M05 (1 CI) | 14 items | Once/org | Not started |
| Execution | M03 (9 items), M04 (4 testing), M08 (4 SOPs) | 17 items | Once/project + per feature | Not started |
| Enablement | M06 (3 process), M07 (6 training), M09 (3 tooling) | 12 items | Once/project | Not started |
| Scale & Measure | M10–M14 | 10+ items | Ongoing | Not started |
| **Already complete** | **M15 (10), M06 slides (5), M08 PR SOP (1)** | **16 items** | — | **Done** |

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Developer Finds Standards for Their Domain (Priority: P1)

A developer starting a new feature needs to understand the organization's standards for API design, security, error handling, or testing. They navigate to the portal, browse by category or role, and find the relevant standards document with clear rules, examples, and quick-reference cheat sheets.

**Why this priority**: Standards (M01) are the foundation everything else builds on. Without published standards, governance, templates, and training have no anchoring reference. Every team member needs these on day one.

**Independent Test**: Can be tested by publishing any single M01 standard (e.g., API standards) and verifying it appears on Explore, is searchable, renders inline HTML correctly, and provides a downloadable DOCX.

**Acceptance Scenarios**:

1. **Given** the API Standards document is published, **When** a developer searches "API versioning", **Then** the document appears in search results with correct metadata (category: knowledge-base, roles: developer/architect, phase: 1).
2. **Given** all 8 M01 standards are published, **When** a user filters by category "knowledge-base" and branch "M01", **Then** all 8 standards appear with consistent formatting, each having both DOCX download and inline HTML reading options.
3. **Given** a standards document is published, **When** a user opens it, **Then** it renders with the teal design system, includes a "Traditional vs. AI-Accelerated" comparison section, and has a quick-reference summary table.

---

### User Story 2 - Scrum Master Sets Up Governance for a New Project (Priority: P1)

A scrum master or engineering manager is bootstrapping a new project and needs to establish governance. They find the constitution templates (L1 org, L2 platform, L3 project), the governance anti-patterns guide, and the deviation workflow — all in a coherent set that explains how governance worked before (heavyweight gates, manual compliance) versus now (AI-enforced, spec-driven, constitution-as-code).

**Why this priority**: Governance (M02) is the structural backbone. Teams cannot operate autonomously without a constitution. This is a one-time setup per org/project but blocks everything downstream.

**Independent Test**: Can be tested by publishing the L1 constitution template and verifying it's a usable template with placeholder markers, renders inline, and links to related governance items.

**Acceptance Scenarios**:

1. **Given** the L1–L3 constitution templates are published, **When** a scrum master navigates to the governance category, **Then** all three templates appear in logical order (L1 → L2 → L3) with clear descriptions of inheritance.
2. **Given** the anti-patterns guide is published, **When** a user reads it, **Then** each anti-pattern includes a "Before AI" scenario, a "With SDD" improvement, and actionable remediation steps.

---

### User Story 3 - Team Lead Onboards New Members Using Training Materials (Priority: P2)

A team lead is onboarding 3 new developers and 1 QA engineer. They follow the Team Onboarding SOP (M08), assign role-specific training modules (M07), and point new members to tooling guides (M09) for Cursor and SpecKit setup. The training materials explain the SDD workflow end-to-end and contrast it with the traditional SDLC the new members may be accustomed to.

**Why this priority**: Training and onboarding directly affect time-to-productivity. Without these, teams adopt SDD inconsistently or not at all.

**Independent Test**: Can be tested by publishing the developer training module and verifying it contains a structured learning path, hands-on exercises, and links to related standards and tools.

**Acceptance Scenarios**:

1. **Given** the Team Onboarding SOP is published, **When** a team lead follows it step-by-step, **Then** each step has a clear "Who", "What", and "Output" with references to specific portal items for deeper reading.
2. **Given** the Developer Training module is published, **When** a developer opens it, **Then** it covers the full SDD workflow (/specify → /clarify → /plan → /tasks → /implement), includes practice exercises, and has a "Traditional vs. AI-Accelerated" comparison per phase.

---

### User Story 4 - Architect Uses Spec Templates and Domain Patterns (Priority: P2)

An architect needs to write a feature spec, an API spec, and a data migration spec for a complex initiative. They pull spec templates from M03, reference the domain pattern catalog for reusable patterns, and use the environment config guide to set up project-specific configuration.

**Why this priority**: Spec templates (M03) are the daily-use tools for the SDD workflow. Every feature goes through /specify, and having consistent templates with AI-assist guidance accelerates this dramatically.

**Independent Test**: Can be tested by publishing the feature spec template and verifying it has placeholder markers, section instructions, and AI-assist tips.

**Acceptance Scenarios**:

1. **Given** all 6 spec templates are published, **When** a user browses the "template" category, **Then** each template appears with a clear description of when to use it (feature vs. bugfix vs. API vs. UI vs. refactor vs. migration).
2. **Given** the domain pattern catalog is published, **When** an architect searches for "pagination" or "auth flow", **Then** relevant reusable patterns appear with integration guidance.

---

### User Story 5 - Engineering Manager Tracks Adoption and Measures Impact (Priority: P3)

An engineering manager is rolling out SDD to 5 teams. They use the adoption playbook (M10) for pilot selection, the risk register (M11) to identify blockers, the change management suite (M12) for stakeholder communication, and the KPI dashboard definitions (M14) to measure improvements in velocity, quality, and developer satisfaction.

**Why this priority**: Scale & Measure (M10–M14) is the final layer. It matters greatly for enterprise adoption, but teams can start using SDD before these are published.

**Independent Test**: Can be tested by publishing the KPI definitions document and verifying it lists measurable metrics with collection methods, baselines, and targets.

**Acceptance Scenarios**:

1. **Given** the adoption playbook is published, **When** an engineering manager reads it, **Then** it includes pilot selection criteria, a rollout timeline template, a community-of-practice charter, and a maturity model with levels.
2. **Given** the cost framework (M13) is published, **When** a manager opens it, **Then** it includes an investment model, ROI calculator methodology, and a "cost of inaction" analysis template.

---

### User Story 6 - UX Designer Runs Pre-SDD Design Process (Priority: P2)

A UX designer needs to produce DesignBriefs before the SDD cycle begins. They follow the 4 UX How-To guides (M-UX) covering research, wireframing, AI-assisted UI design, and the DesignBriefs folder structure. Each guide explains how AI tools accelerate design work and what artifacts feed into /specify.

**Why this priority**: The UX/pre-SDD design process is upstream of everything. Without it, specs lack design context and AI-generated code doesn't match user expectations.

**Independent Test**: Can be tested by publishing the UX Research guide and verifying it follows the How-To structure (What you'll produce, When, Who, Steps with AI tips, Pitfalls, Handoff checklist).

**Acceptance Scenarios**:

1. **Given** all 4 M-UX guides are published, **When** a UX designer follows them in sequence, **Then** each guide produces a specific artifact that feeds into the next guide, culminating in a complete DesignBriefs folder.
2. **Given** a UX guide is published, **When** a user reads the "AI Pitfalls" section, **Then** it lists 3–5 specific ways AI tools can lead designers astray and how to mitigate each.

---

### Edge Cases

- What happens when a content item references a related item that hasn't been published yet? The portal should handle missing slugs gracefully (show "coming soon" or omit the link).
- What happens when two content items across modules cover overlapping topics (e.g., M01 Security Standards and M04 Security Testing)? Each document must clearly scope its boundaries and cross-reference the other.
- What happens when a standard is updated after training materials and SOPs reference the original version? Documents must include version numbers and dates; the portal's `date_updated` field tracks currency.
- How does content remain consistent when generated across many sessions? The 3-file delivery pattern, metadata schema, and design system specifications in CLAUDE.md enforce consistency.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Every content item MUST follow the 3-file delivery pattern: primary file (DOCX/HTML) + HTML companion (for DOCX items) + metadata JSON in `content/metadata/`.
- **FR-002**: Every metadata JSON MUST validate against the content item schema (all required fields present, valid category/role/phase values, unique slug).
- **FR-003**: Every content item MUST include a "Traditional SDLC vs. AI-Accelerated SDD" perspective — explaining what changes with AI tools and agentic IDEs.
- **FR-004**: Every DOCX MUST use the portal design system (Trebuchet MS headers, Calibri body, teal palette, US Letter page setup, callout patterns per CLAUDE.md).
- **FR-005**: Every HTML companion MUST use inline styles only (no external CSS, no Tailwind), render correctly standalone and embedded, and follow the teal design system.
- **FR-006**: Standards documents (M01) MUST follow the structure: Overview, Principles, Standards with rationale, Good/Bad examples, Quick Reference table, Enforcement section.
- **FR-007**: SOPs (M08) MUST follow the structure: Purpose, Scope, Roles table, Process steps with Who/Output, Completion checklist, Related docs.
- **FR-008**: Templates (M03) MUST include placeholder markers ([PLACEHOLDER]) and usage instructions in grey italic text.
- **FR-009**: How-To guides (M-UX) MUST follow the structure: What you'll produce, When to do this, Who does this, Steps with AI-assist tips, AI pitfalls, Handoff checklist.
- **FR-010**: Training materials (M07) MUST be role-specific and include hands-on exercises, not just reference text.
- **FR-011**: Interactive slides MUST be self-contained HTML (no external dependencies), use the dark-bg slide design system, and work both in iframes and standalone.
- **FR-012**: Each module's content MUST be internally cross-referenced via the `related` field in metadata, linking to 2–4 closely related items.
- **FR-013**: Content MUST be generated in the priority order defined in CLAUDE.md Section 14 (Foundation → Execution → Enablement → Scale & Measure → UX).
- **FR-014**: Each completed item MUST update the PLATFORM_MASTER_TRACKER.md to mark the row complete.
- **FR-015**: All DOCX files MUST pass validation via `python scripts/office/validate.py` before being declared complete.
- **FR-016**: Hex colors in DOCX generation MUST NOT use the `#` prefix (causes file corruption in docx-js).
- **FR-017**: Table widths in DOCX MUST use `WidthType.DXA` (never PERCENTAGE) and column widths must sum to table width.
- **FR-018**: Content MUST NOT touch any portal code (`app/`, `components/`, `lib/`, `pages/`).

### Key Entities

- **Content Item**: A single publishable unit (standard, SOP, template, guide, slide deck, blog) with a unique slug, belonging to one module, one category, one phase, and one or more roles. Delivered as up to 3 files.
- **Module**: A thematic grouping (M01–M15, M-UX) containing 1–10 content items that together cover a domain of engineering practice.
- **Phase**: A delivery timeline bucket (0–4) that groups modules by when they should be produced and adopted.
- **Zone**: An operational classification from the setup-vs-operate model — "Setup" (one-time per org/project) vs. "Operate" (repeats per feature). Determines the frequency guidance in each document.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All modules (M01–M14, M-UX) have at least their core content items published — raising the total from 16 to 70+ published items.
- **SC-002**: Every published content item renders correctly on the portal: appears in Explore search results, filters by correct category/role/phase, and displays via the appropriate rendering pattern (inline HTML, iframe, or download).
- **SC-003**: 100% of published DOCX files pass the `validate.py` validation check with zero errors.
- **SC-004**: Every content item that has a DOCX primary file also has an HTML companion that renders correctly standalone (opened in browser) and embedded (in portal detail page).
- **SC-005**: Each module's content items are internally cross-referenced — a reader following related links can navigate the full module without returning to the category listing.
- **SC-006**: Every standards document, SOP, and guide includes a clear "before/after" narrative comparing traditional SDLC practices with the AI-accelerated SDD approach.
- **SC-007**: The portal roadmap page shows 100% completion across all 5 phases (0–4) once all content is published.
- **SC-008**: Any team member, regardless of role, can find content relevant to their job function by filtering the Explore page by their role and seeing 5+ items.

## Assumptions

- The DOCX generation toolchain (`docx` npm package) is available and working. Node.js scripts are the primary generation method.
- The `validate.py` script exists at `scripts/office/validate.py` for DOCX validation.
- The portal code (Next.js) does not need any changes — new content is discovered automatically via metadata JSON files.
- The design system, taxonomy (categories, roles, phases, branches), and metadata schema are locked and should not be modified.
- Content is authored and published from the current branch without needing portal infrastructure changes.
- Blog-style content uses Georgia font for body text per the design system spec.
- The "gap" items identified in the coverage map (Accessibility standards, Vendor evaluation, Compliance/audit trail, Inner source model) are out of scope for this initial effort but may be added as future modules.

## Dependencies

- **M15 (SDD Framework)**: Already complete (10 items). All other modules reference SDD concepts established here.
- **M06 (Phase Slides)**: Already complete (5 slides). Training materials and SOPs may reference these.
- **M08 PR Review SOP**: Already complete. Other M08 SOPs follow the same format.
- **CLAUDE.md**: The authoritative specification for content generation rules, design system, and metadata schema.
- **`scripts/diagram-sources/sdlc_coverage_map_v3.html`**: Defines the full scope of content items across all modules.
- **`scripts/diagram-sources/setup_vs_operate_v3.html`**: Defines the setup-vs-operate classification and frequency (once/org, once/project, per feature) for each content item.

## Out of Scope

- Portal code changes (Next.js app, components, lib, config files beyond info-map.json and learning-paths.json)
- Gap items from coverage map (Accessibility, Vendor evaluation, Compliance/audit, Inner source) — these need separate scope decisions
- Video content or multimedia beyond HTML slides
- Translations or localization
- User authentication or access control on the portal
- Analytics or tracking implementation
