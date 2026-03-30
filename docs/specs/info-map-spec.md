# Info Map — Page Specification

> **Route**: `/info-map`
> **Nav position**: Between "Learning Paths" and "Roadmap"
> **Nav order**: Home · Explore · Learning Paths · **Info Map** · Roadmap · Search
> **Data source**: `config/info-map.json` (hierarchy) + `content/metadata/B##-*.json` (status)

---

## What This Page Does

Displays the complete content hierarchy as a navigable tree: Domain → Branch → Sub-topic → Item. Each item shows a coloured circle indicating status: green (published, clickable link) or empty outline (to-do). Domains are collapsible accordions.

This is the "table of contents" for the entire portal — a single page where anyone can see everything that exists, everything that's planned, and how it's organised.

---

## Visual Design

### Legend (top of page)
```
● Published    ○ To do
```
Green filled circle = published (links to /content/{slug})
Empty circle with border = not yet published (no link)

### Summary stats (below legend)
Three metric cards in a row:
- Published: count of metadata files with status "published"
- Remaining: total - published  
- Total: count of all items in info-map.json

### Hierarchy levels

**Level 1 — Domain** (collapsible accordion)
- Left colour bar (4px, domain colour from config)
- Domain name (16px, bold)
- Aggregate count: "X / Y" (published / total for all branches in this domain)
- Phase badge: "Phase N"
- Click to expand/collapse. Default state: all collapsed except the domain with the most recent published content.

**Level 2 — Branch** (always visible when domain is expanded)
- Indented under domain
- Branch name with number: "Branch 15: SpecKit & SDD Framework"
- Count: "X / Y" at the right
- Left border line connecting to domain

**Level 3 — Sub-topic** (optional grouping)
- Indented under branch
- Sub-topic name (bold, slightly muted)
- Groups related items (e.g., "UI Design System" groups its standard + quick ref + diagram)
- Not all branches have sub-topics — some have flat items directly under the branch

**Level 4 — Item** (leaf node)
- Status circle: ● green (published) or ○ empty (to-do)
- Item title — if published, rendered as a clickable link to `/content/{slug}`
- Category badge: small pill showing the content category (knowledge-base, cheat-sheet, sop, etc.)

---

## Config File: `config/info-map.json`

This file defines the hierarchy. The portal reads it at build time and cross-references each item's slug against catalog registrations in `content/metadata/*.json` to determine published/to-do status.

```json
{
  "domains": [
    {
      "slug": "standards-and-foundation",
      "name": "Standards & foundation",
      "color": "#0d9488",
      "phase": 1,
      "branches": [
        {
          "number": 1,
          "name": "Organization-level standards",
          "groups": [
            {
              "name": "UI Design System",
              "items": [
                { "slug": "B01-ui-design-system-standard", "title": "Standard", "category": "knowledge-base" },
                { "slug": "B01-ui-design-system-quickref", "title": "Quick reference", "category": "cheat-sheet" },
                { "slug": "B01-ui-design-system-diagram", "title": "Diagram", "category": "diagram" }
              ]
            },
            {
              "name": "API Standards",
              "items": [
                { "slug": "B01-api-standards", "title": "Standard", "category": "knowledge-base" },
                { "slug": "B01-api-standards-quickref", "title": "Quick reference", "category": "cheat-sheet" }
              ]
            },
            {
              "name": "Data Standards",
              "items": [
                { "slug": "B01-data-standards", "title": "Standard", "category": "knowledge-base" },
                { "slug": "B01-data-standards-quickref", "title": "Quick reference", "category": "cheat-sheet" }
              ]
            },
            {
              "name": "Security Standards",
              "items": [
                { "slug": "B01-security-standards", "title": "Standard", "category": "knowledge-base" },
                { "slug": "B01-security-quickref", "title": "Quick reference", "category": "cheat-sheet" }
              ]
            },
            {
              "name": "Observability",
              "items": [
                { "slug": "B01-observability-standards", "title": "Standard", "category": "knowledge-base" },
                { "slug": "B01-observability-quickref", "title": "Quick reference", "category": "cheat-sheet" }
              ]
            },
            {
              "name": "Error Handling",
              "items": [
                { "slug": "B01-error-handling-standards", "title": "Standard", "category": "knowledge-base" },
                { "slug": "B01-error-handling-quickref", "title": "Quick reference", "category": "cheat-sheet" }
              ]
            },
            {
              "name": "CI/CD",
              "items": [
                { "slug": "B01-cicd-standards", "title": "Standard", "category": "knowledge-base" },
                { "slug": "B01-cicd-quickref", "title": "Quick reference", "category": "cheat-sheet" }
              ]
            },
            {
              "name": "AI/ML",
              "items": [
                { "slug": "B01-ml-standards", "title": "Standard", "category": "knowledge-base" },
                { "slug": "B01-ml-quickref", "title": "Quick reference", "category": "cheat-sheet" }
              ]
            }
          ],
          "items": [
            { "slug": "B01-standards-overview-slides", "title": "Standards overview", "category": "interactive-slides" }
          ]
        },
        {
          "number": 2,
          "name": "Governance layer",
          "items": [
            { "slug": "B02-constitution", "title": "Constitution", "category": "constitution" },
            { "slug": "B02-constitution-explained", "title": "Constitution explained", "category": "blog" },
            { "slug": "B02-prompt-rules", "title": "Prompt rules", "category": "governance" },
            { "slug": "B02-anti-patterns", "title": "Anti-pattern registry", "category": "governance" },
            { "slug": "B02-change-process", "title": "Standards change process", "category": "sop" },
            { "slug": "B02-deviation-workflow", "title": "Deviation workflow", "category": "sop" },
            { "slug": "B02-governance-model-slides", "title": "Governance model", "category": "interactive-slides" }
          ]
        },
        {
          "number": 5,
          "name": "Automated enforcement (CI)",
          "items": [
            { "slug": "B05-eslint-rules", "title": "ESLint rules guide", "category": "tool-guide" },
            { "slug": "B05-pr-checklist", "title": "PR review checklist", "category": "cheat-sheet" },
            { "slug": "B05-precommit-hooks", "title": "Pre-commit hooks guide", "category": "tool-guide" },
            { "slug": "B05-ci-pipeline-gates", "title": "CI pipeline gates", "category": "knowledge-base" },
            { "slug": "B05-enforcement-deck", "title": "Enforcement overview deck", "category": "slides" },
            { "slug": "B05-enforcement-flow-slides", "title": "Enforcement flow", "category": "interactive-slides" }
          ]
        }
      ]
    },
    {
      "slug": "sdd-and-specifications",
      "name": "SDD & specifications",
      "color": "#185FA5",
      "phase": 2,
      "branches": [
        {
          "number": 15,
          "name": "SpecKit & SDD framework",
          "groups": [
            {
              "name": "SDD methodology",
              "items": [
                { "slug": "B15-sdd-overview", "title": "Overview guide", "category": "knowledge-base" },
                { "slug": "B15-sdd-blog-why", "title": "Why it matters (blog)", "category": "blog" }
              ]
            },
            {
              "name": "SpecKit workflow",
              "items": [
                { "slug": "B15-speckit-workflow", "title": "Workflow guide", "category": "knowledge-base" },
                { "slug": "B15-speckit-workflow-diagram", "title": "Workflow diagram", "category": "diagram" },
                { "slug": "B15-speckit-commands", "title": "Command reference", "category": "cheat-sheet" }
              ]
            },
            {
              "name": "Spec writing",
              "items": [
                { "slug": "B15-spec-anatomy", "title": "Spec anatomy guide", "category": "knowledge-base" },
                { "slug": "B15-spec-quality-gates", "title": "Spec quality gates", "category": "sop" }
              ]
            }
          ],
          "items": [
            { "slug": "B15-repo-structure", "title": "Repo structure template", "category": "template" },
            { "slug": "B15-sdd-workflow-slides", "title": "SDD workflow slides", "category": "interactive-slides" },
            { "slug": "B15-spec-to-code-slides", "title": "Spec-to-code journey", "category": "interactive-slides" }
          ]
        },
        {
          "number": 3,
          "name": "Spec templates",
          "groups": [
            {
              "name": "Spec templates (6 types)",
              "items": [
                { "slug": "B03-tpl-feature-spec", "title": "Feature spec", "category": "template" },
                { "slug": "B03-tpl-bugfix-spec", "title": "Bug fix spec", "category": "template" },
                { "slug": "B03-tpl-refactor-spec", "title": "Refactor spec", "category": "template" },
                { "slug": "B03-tpl-api-spec", "title": "API endpoint spec", "category": "template" },
                { "slug": "B03-tpl-ui-spec", "title": "UI screen spec", "category": "template" },
                { "slug": "B03-tpl-migration-spec", "title": "Data migration spec", "category": "template" }
              ]
            }
          ],
          "items": [
            { "slug": "B03-domain-patterns", "title": "Domain pattern catalog", "category": "knowledge-base" },
            { "slug": "B03-env-config", "title": "Environment config guide", "category": "tool-guide" },
            { "slug": "B03-spec-template-gallery", "title": "Spec template gallery", "category": "interactive-slides" }
          ]
        },
        {
          "number": 8,
          "name": "Templates & SOPs",
          "items": [
            { "slug": "B08-sop-pr-review-ai", "title": "PR review SOP (AI code)", "category": "sop" },
            { "slug": "B08-sop-project-bootstrap", "title": "Project bootstrap SOP", "category": "sop" },
            { "slug": "B08-sop-onboarding", "title": "Team onboarding SOP", "category": "sop" },
            { "slug": "B08-sop-incident-response", "title": "Incident response SOP", "category": "sop" },
            { "slug": "B08-tpl-deviation", "title": "Deviation request template", "category": "template" },
            { "slug": "B08-tpl-retro", "title": "Retrospective template", "category": "template" }
          ]
        },
        {
          "number": 4,
          "name": "Test automation",
          "groups": [
            {
              "name": "Test strategy",
              "items": [
                { "slug": "B04-test-strategy-playbook", "title": "Playbook", "category": "playbook" },
                { "slug": "B04-test-strategy-deck", "title": "Strategy deck", "category": "slides" }
              ]
            },
            {
              "name": "Test standards (the triad)",
              "items": [
                { "slug": "B04-functional-testing", "title": "Functional testing", "category": "knowledge-base" },
                { "slug": "B04-security-testing", "title": "Security testing", "category": "knowledge-base" },
                { "slug": "B04-performance-testing", "title": "Performance testing", "category": "knowledge-base" }
              ]
            }
          ],
          "items": [
            { "slug": "B04-test-quickref", "title": "Quick reference", "category": "cheat-sheet" },
            { "slug": "B04-test-triad-slides", "title": "Test triad slides", "category": "interactive-slides" }
          ]
        }
      ]
    },
    {
      "slug": "process-and-enablement",
      "name": "Process & enablement",
      "color": "#534AB7",
      "phase": 3,
      "branches": [
        {
          "number": 7,
          "name": "Training & enablement",
          "groups": [
            {
              "name": "SDD methodology",
              "items": [
                { "slug": "B07-train-sdd-deck", "title": "Deck", "category": "training-material" },
                { "slug": "B07-train-sdd-handout", "title": "Handout", "category": "training-material" }
              ]
            },
            {
              "name": "Cursor AI proficiency",
              "items": [
                { "slug": "B07-train-cursor-deck", "title": "Deck", "category": "training-material" },
                { "slug": "B07-train-cursor-handout", "title": "Handout", "category": "training-material" }
              ]
            },
            {
              "name": "Prompt engineering",
              "items": [
                { "slug": "B07-train-prompts-deck", "title": "Deck", "category": "training-material" },
                { "slug": "B07-train-prompts-handout", "title": "Handout", "category": "training-material" }
              ]
            },
            {
              "name": "Standards awareness",
              "items": [
                { "slug": "B07-train-standards-deck", "title": "Deck", "category": "training-material" },
                { "slug": "B07-train-standards-handout", "title": "Handout", "category": "training-material" }
              ]
            },
            {
              "name": "Spec writing",
              "items": [
                { "slug": "B07-train-specwriting-deck", "title": "Deck", "category": "training-material" },
                { "slug": "B07-train-specwriting-handout", "title": "Handout", "category": "training-material" }
              ]
            },
            {
              "name": "AI code review",
              "items": [
                { "slug": "B07-train-codereview-deck", "title": "Deck", "category": "training-material" },
                { "slug": "B07-train-codereview-handout", "title": "Handout", "category": "training-material" }
              ]
            }
          ],
          "items": [
            { "slug": "B07-learning-path-slides", "title": "Learning path navigator", "category": "interactive-slides" }
          ]
        },
        {
          "number": 6,
          "name": "Process & methodology impact",
          "groups": [
            {
              "name": "Role evolution",
              "items": [
                { "slug": "B06-role-evolution", "title": "Guide", "category": "knowledge-base" },
                { "slug": "B06-role-evolution-quickref", "title": "Quick reference", "category": "cheat-sheet" }
              ]
            }
          ],
          "items": [
            { "slug": "B06-ceremony-changes", "title": "Sprint ceremony changes", "category": "knowledge-base" },
            { "slug": "B06-dor-dod", "title": "DoR / DoD updates", "category": "knowledge-base" },
            { "slug": "B06-estimation-guide", "title": "Estimation recalibration", "category": "knowledge-base" },
            { "slug": "B06-process-impact-deck", "title": "Process impact deck", "category": "slides" },
            { "slug": "B06-role-evolution-slides", "title": "Role evolution slides", "category": "interactive-slides" }
          ]
        },
        {
          "number": 9,
          "name": "Tooling & infrastructure",
          "items": [
            { "slug": "B09-cursor-setup", "title": "Cursor AI setup guide", "category": "tool-guide" },
            { "slug": "B09-speckit-integration", "title": "SpecKit integration guide", "category": "tool-guide" },
            { "slug": "B09-cicd-setup", "title": "CI/CD pipeline setup", "category": "tool-guide" },
            { "slug": "B09-test-framework-setup", "title": "Test framework setup", "category": "tool-guide" },
            { "slug": "B09-tooling-landscape", "title": "Tooling landscape diagram", "category": "diagram" },
            { "slug": "B09-tooling-ecosystem-slides", "title": "Tooling ecosystem slides", "category": "interactive-slides" }
          ]
        }
      ]
    },
    {
      "slug": "scale-and-measure",
      "name": "Scale & measure",
      "color": "#BA7517",
      "phase": 4,
      "branches": [
        {
          "number": 10,
          "name": "Scaling & adoption",
          "items": [
            { "slug": "B10-pilot-selection", "title": "Pilot selection criteria", "category": "playbook" },
            { "slug": "B10-rollout-plan", "title": "Phased rollout plan", "category": "playbook" },
            { "slug": "B10-cop-charter", "title": "CoP charter", "category": "knowledge-base" },
            { "slug": "B10-maturity-assessment", "title": "Maturity assessment", "category": "assessment" },
            { "slug": "B10-adoption-deck", "title": "Adoption deck", "category": "slides" },
            { "slug": "B10-maturity-journey-slides", "title": "Maturity journey slides", "category": "interactive-slides" }
          ]
        },
        {
          "number": 13,
          "name": "Cost framework",
          "items": [
            { "slug": "B13-investment-model", "title": "Investment model", "category": "knowledge-base" },
            { "slug": "B13-ongoing-costs", "title": "Ongoing cost model", "category": "knowledge-base" },
            { "slug": "B13-cost-of-inaction", "title": "Cost of inaction (blog)", "category": "blog" },
            { "slug": "B13-cost-benefit", "title": "Cost-benefit analysis", "category": "knowledge-base" }
          ]
        },
        {
          "number": 14,
          "name": "KPIs & measurement",
          "items": [
            { "slug": "B14-kpi-definitions", "title": "KPI definitions", "category": "knowledge-base" },
            { "slug": "B14-measurement-cadence", "title": "Measurement cadence", "category": "knowledge-base" },
            { "slug": "B14-dashboard-template", "title": "Dashboard template", "category": "template" },
            { "slug": "B14-kpi-quickref", "title": "KPI quick reference", "category": "cheat-sheet" },
            { "slug": "B14-kpi-dashboard-slides", "title": "KPI dashboard slides", "category": "interactive-slides" }
          ]
        },
        {
          "number": 11,
          "name": "Risk & mitigation",
          "items": [
            { "slug": "B11-risk-register", "title": "Risk register", "category": "knowledge-base" },
            { "slug": "B11-mitigation-playbook", "title": "Mitigation playbook", "category": "playbook" }
          ]
        },
        {
          "number": 12,
          "name": "Change management",
          "items": [
            { "slug": "B12-communication-plan", "title": "Communication plan", "category": "playbook" },
            { "slug": "B12-stakeholder-deck", "title": "Stakeholder deck", "category": "slides" },
            { "slug": "B12-cultural-shift", "title": "Cultural shift guide", "category": "knowledge-base" },
            { "slug": "B12-career-paths", "title": "Career path evolution", "category": "knowledge-base" }
          ]
        }
      ]
    }
  ]
}
```

---

## Rendering Logic

### Status resolution
For each item in info-map.json, check if a catalog file exists at `content/metadata/{slug}.json` (pattern `B##-*.json`):
- If it exists AND `status === "published"` → green circle, clickable link to `/content/{slug}`
- If it exists AND `status === "coming-soon"` → empty circle, no link
- If no metadata file exists → empty circle, no link

### Count computation
- Branch count: count published / total items (including items inside groups)
- Domain count: sum of all branch counts within the domain
- Overall stats: sum of all domain counts

### Accordion behaviour
- All domains start collapsed EXCEPT the domain containing the most recently published item (by `date_published` in metadata)
- Clicking a domain header toggles expand/collapse
- Expand/collapse is animated (smooth height transition)
- Multiple domains can be expanded simultaneously

### Responsive
- Mobile: full width, same hierarchy, smaller font
- Sub-topic groups stack vertically (no horizontal compact layout on mobile)

---

## Component Structure

```
src/app/info-map/page.tsx                # Info Map page
src/components/info-map/
  InfoMapLegend.tsx                      # Legend + stats
  DomainAccordion.tsx                    # Collapsible domain with colour bar
  BranchSection.tsx                      # Branch with count
  SubTopicGroup.tsx                      # Optional sub-topic grouping
  InfoMapItem.tsx                        # Leaf item with circle + title + category badge
```

---

## Acceptance Criteria

- [ ] Route `/info-map` works
- [ ] Nav bar shows "Info Map" between "Learning Paths" and "Roadmap"
- [ ] Legend shows green circle = Published, empty circle = To do
- [ ] Summary stats show Published / Remaining / Total counts
- [ ] All 4 domains render with correct colour bars and phase badges
- [ ] Domains are collapsible accordions with smooth animation
- [ ] Domain with most recent published content is expanded by default
- [ ] Branch counts (X / Y) are accurate based on metadata
- [ ] Sub-topic groupings display correctly (indented, grouped)
- [ ] Published items show green circle and are clickable links to `/content/{slug}`
- [ ] Unpublished items show empty circle with no link
- [ ] Category badges display next to each item
- [ ] Page works on mobile (320px+)
- [ ] Adding a new metadata JSON file updates circles and counts on next build
