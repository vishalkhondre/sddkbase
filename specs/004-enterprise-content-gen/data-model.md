# Data Model: Enterprise Content Generation

**Date**: 2026-03-27 | **Branch**: `004-enterprise-content-gen`

## Entities

### ContentItem

The primary entity. Each content item is a publishable unit registered on the portal.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | string | Yes | Display title, sentence case |
| slug | string | Yes | Unique ID: `B{NN}-{kebab-case}` or `B-UX-{NN}-{kebab}` |
| description | string | Yes | 1–2 sentence summary |
| category | enum | Yes | One of 15 valid categories |
| roles | string[] | Yes | One or more valid role slugs |
| branch | integer | Yes | 1–15 (maps to module number) |
| phase | integer | Yes | 0–4 (delivery phase) |
| format | enum | Yes | `docx`, `pptx`, `html`, `png` |
| file | string | Yes | Relative path to primary file |
| html_file | string | No | Relative path to HTML companion |
| thumbnail | string | No | Relative path to PNG thumbnail |
| status | enum | Yes | Always `"published"` for new items |
| tags | string[] | Yes | 5–10 lowercase tags from controlled vocabulary |
| featured | boolean | No | Default false |
| date_published | string | Yes | ISO date (YYYY-MM-DD) |
| date_updated | string | Yes | Same as date_published on creation |
| related | string[] | Yes | 2–4 related item slugs |
| source | string | Yes | Always `"engineering-platform"` |
| author | string | No | Default `"Platform Engineering"` |

### Module

A thematic grouping. Not stored as a separate entity — encoded via `branch` number in ContentItem.

| Branch | Module | Phase | Content Dir | Item Count (target) |
|--------|--------|-------|-------------|---------------------|
| 1 | Org-level Standards | 1 | standards/ | 8 |
| 2 | Governance Layer | 1 | governance/ | 5 |
| 3 | Spec Templates | 2 | templates/, patterns/ | 9 |
| 4 | Test Automation Layer | 2 | testing/ | 4 |
| 5 | Automated Enforcement | 1 | standards/ | 1 |
| 6 | Process & Methodology | 3 | sops/ | 3 (+ 5 existing slides) |
| 7 | Training & Enablement | 3 | training/ | 6 |
| 8 | Templates & SOPs | 2 | sops/ | 4 (+ 1 existing) |
| 9 | Tooling & Infrastructure | 3 | tooling/ | 3 |
| 10 | Scaling & Adoption | 4 | adoption/ | 3 |
| 11 | Risk & Mitigation | 4 | risk/ | 1 |
| 12 | Change Management | 4 | change-mgmt/ | 3 |
| 13 | Cost Framework | 4 | cost/ | 1 |
| 14 | KPIs & Measurement | 4 | kpis/ | 2 |
| 15 | SpecKit & SDD Framework | 2 | sdd/ | 0 (10 existing — complete) |

### ContentType (Document Structure Templates)

Each category has a prescribed document structure. These are not stored entities — they are generation patterns.

| Category | Required Sections |
|----------|-------------------|
| knowledge-base (standards) | Overview, Principles, Standards + Rationale, Good/Bad Examples, Quick Reference, Enforcement |
| sop | Purpose, Scope, Roles Table, Process Steps (Who/Output), Checklist, Related Docs |
| template | Cover, Sections with [PLACEHOLDER] markers, Instructions in grey italic |
| training-material | Role Context, What's Changing, Learning Objectives, Content Sections, Exercises, Assessment |
| playbook | Executive Summary, Strategy, Step-by-Step Playbook, Decision Frameworks, Templates, Metrics |
| how-to (UX) | What You'll Produce, When, Who, Steps with AI Tips, AI Pitfalls, Handoff Checklist |
| tool-guide | Prerequisites, Installation, Configuration, Workflow Integration, Troubleshooting |
| governance | Context, Rules/Principles, Anti-Patterns, Remediation, Escalation |
| assessment | Maturity Levels, Assessment Criteria, Scoring, Recommendations |
| interactive-slides | Full-viewport HTML, dark-bg, JS navigation, self-contained |

### FileDeliveryUnit

The 3-file bundle produced for each content item.

```
{slug}.docx          → Primary content file (or .html for slides)
{slug}.html          → HTML companion (inline styles, portal-embeddable)
{slug}.json          → Metadata registration (in content/metadata/)
```

## Relationships

```
Module (branch) 1──* ContentItem
Phase           1──* Module
Category        1──* ContentItem
Role            *──* ContentItem (many-to-many via roles array)
ContentItem     *──* ContentItem (many-to-many via related array)
```

## State Transitions

Content items have a simple lifecycle:

```
[Not Started] → [In Generation] → [Validated] → [Published]
                                       ↑
                                  [Fix Errors] ← [Validation Failed]
```

- **Not Started**: Listed in plan, no files exist
- **In Generation**: DOCX script written and executed
- **Validation Failed**: `validate.py` reports errors → fix and re-run
- **Validated**: DOCX passes validation, HTML companion written
- **Published**: Metadata JSON written, tracker updated, item live on portal
