<!--
  Sync Impact Report
  ==================
  Version change: 1.0.0 → 1.1.0
  Modified principles: II (Testing Discipline — AC verification split),
    VI (Content Discoverability — binary/metadata search scope)
  Added sections:
    - Principle I: Code Quality
    - Principle II: Testing Discipline
    - Principle III: User Experience Consistency
    - Principle IV: Performance
    - Principle V: Simplicity
    - Principle VI: Content Discoverability
    - Principle VII: Deployment
    - Section: Compliance & Enforcement
    - Section: Amendment Procedure
  Removed sections: None
  Templates requiring updates:
    - .specify/templates/plan-template.md — ✅ no update needed
      (Constitution Check section is dynamic, populated at plan time)
    - .specify/templates/spec-template.md — ✅ no update needed
      (acceptance scenarios align with Testing Discipline principle)
    - .specify/templates/tasks-template.md — ✅ no update needed
      (task phases and test-first guidance align with principles)
  Follow-up TODOs: Maintain `docs/sc-test-matrix.md` per Principle II for active features
-->

# KBase Constitution

## Core Principles

### I. Code Quality

Every module of code MUST be modular, readable, and lint-clean.

- All source files MUST pass the project's configured linter and
  formatter with zero warnings before merge.
- Code MUST be organized into small, single-responsibility modules.
  No file should mix unrelated concerns.
- Magic numbers, inline URLs, credentials, and environment-specific
  values MUST NOT appear in source code. All such values MUST be
  extracted to configuration files or environment variables.
- Naming MUST be descriptive and consistent. Abbreviations are
  prohibited unless they are industry-standard (e.g., URL, HTML, ID).

**Rationale**: Modular, lint-clean code reduces review friction,
prevents integration bugs, and keeps the codebase navigable as it
grows.

**Developer Implications**: Configure linter/formatter in CI so
violations block merge. Use pre-commit hooks locally. Extract every
hardcoded value on first encounter — do not defer.

### II. Testing Discipline

Every feature MUST ship with unit tests and integration tests that
are deterministic and driven by acceptance criteria.

- Unit tests MUST cover all public functions and edge cases.
  Integration tests MUST verify cross-module and external-service
  interactions.
- Tests MUST be deterministic: no reliance on wall-clock time,
  network availability, or execution order. Flaky tests MUST be
  fixed or removed within one sprint.
- Every acceptance criterion in the spec MUST map to **verifiable**
  evidence before release:
  - Criteria that **can** be checked by machine in CI MUST map to at
    least one **automated** test. Untested **automatable** criteria
    block release.
  - Criteria that are **inherently non-automatable** (for example
    moderated usability studies, human-signed release attestations, or
    policy sign-off) MUST map to a **documented checklist or artifact**
    under `docs/` (or a feature-local path linked from the plan/tasks)
    that is completed and retained per release. The mapping from each
    success criterion to either a test ID or a checklist item MUST be
    recorded in `docs/sc-test-matrix.md` (or a feature-local matrix
    linked from it).
- Test names MUST describe the scenario under test in plain language.

**Rationale**: Deterministic, acceptance-driven tests are the only
reliable proof that a feature works as specified. Flaky tests erode
trust and slow delivery.

**Developer Implications**: Write tests before or alongside
implementation. Map each acceptance scenario to a test ID. CI MUST
fail on any test regression.

### III. User Experience Consistency

All user-facing surfaces MUST follow a shared design system and
deliver predictable, clean interactions.

- A design system (tokens, components, typography, spacing) MUST be
  defined and used for every UI element. Ad-hoc styling is
  prohibited.
- UI components MUST be built as reusable, composable units stored
  in a shared component library.
- Navigation patterns MUST be predictable: consistent placement of
  menus, breadcrumbs, and back actions across all views.
- Content presentation MUST be clean and distraction-free. Avoid
  visual clutter, inconsistent alignment, or orphaned UI states.

**Rationale**: Users build mental models from consistent patterns.
Breaking those patterns increases cognitive load and reduces trust.

**Developer Implications**: Reference the design system for every UI
change. New components MUST be added to the shared library, not
inlined. Navigation changes require cross-view impact review.

### IV. Performance

The application MUST load fast, depend on minimal external
libraries, render efficiently, and pre-render static content.

- Initial page load MUST complete in under 2 seconds on a standard
  broadband connection. Subsequent navigations MUST feel instant
  (< 300 ms).
- Dependencies MUST be justified. Every third-party library MUST
  solve a problem that cannot be reasonably solved in-house with
  less total complexity.
- Rendering MUST avoid unnecessary reflows, repaints, and
  re-renders. Use memoization, virtualization, and lazy loading
  where applicable.
- Content that does not change per-request MUST be pre-rendered or
  statically generated at build time.

**Rationale**: Performance is a feature. Slow applications lose users;
bloated dependency trees introduce security risk and maintenance
burden.

**Developer Implications**: Profile before and after adding
dependencies. Use bundle analysis in CI. Measure Core Web Vitals (or
equivalent) and block merge on regressions.

### V. Simplicity

Build the MVP first. Do not over-engineer.

- Every feature MUST start with the simplest implementation that
  satisfies the acceptance criteria. Abstractions are introduced
  only when a concrete, repeated need is demonstrated.
- YAGNI (You Aren't Gonna Need It): do not build for hypothetical
  future requirements. Three similar lines of code are preferred
  over a premature abstraction.
- Complexity MUST be justified in the plan's Complexity Tracking
  table before implementation begins.

**Rationale**: Over-engineering creates maintenance burden, slows
onboarding, and often solves problems that never materialize.

**Developer Implications**: During code review, challenge any
abstraction that serves fewer than three concrete call sites. Default
to the direct approach.

### VI. Content Discoverability

All content MUST carry mandatory metadata, use consistent tagging,
and be searchable and filterable.

- Every content item MUST include structured metadata: title,
  description, author, created date, updated date, category, and
  tags.
- Tags MUST come from a controlled vocabulary maintained in a
  project-level taxonomy file. Free-form tags are prohibited.
- The application MUST provide search and filter capabilities across
  all content collections. Search MUST cover titles, descriptions,
  tags, and body text **where a body exists**. For catalog items that
  are registered by metadata only (for example binary attachments
  without indexed full text), search and filter MUST still cover
  title, description, tags, and other structured metadata fields so
  that content remains discoverable.
- Content without the required metadata fields MUST fail validation
  and be blocked from publication.

**Rationale**: Content that cannot be found delivers no value.
Consistent metadata enables reliable search, filtering, and
cross-referencing.

**Developer Implications**: Enforce metadata schemas at the data
layer. Build tag validation into the content pipeline. Expose
filter/search in every content listing view.

### VII. Deployment

The application MUST be Dockerized, Ubuntu-compatible, and driven
entirely by environment configuration.

- A production-ready Dockerfile MUST exist at the repository root.
  The image MUST build and run on Ubuntu 22.04+ without manual
  intervention.
- All environment-specific values (database URLs, API keys, feature
  flags, ports) MUST be injected via environment variables or
  mounted config files — never baked into the image.
- Docker Compose (or equivalent) MUST be provided for local
  development parity with production.
- Deployments MUST be reproducible: given the same image tag and
  environment variables, the application MUST behave identically.

**Rationale**: Dockerized, environment-driven deployments eliminate
"works on my machine" failures and enable consistent CI/CD across
all environments.

**Developer Implications**: Test the Docker build in CI on every push.
Never commit secrets or environment-specific config to the
repository. Document all required environment variables in a
`.env.example` file.

## Compliance & Enforcement

- All pull requests MUST be reviewed for compliance with these
  principles before merge. Reviewers MUST cite the relevant
  principle number when requesting changes.
- CI pipelines MUST enforce automated checks for: linting (I),
  test passage and coverage thresholds (II), bundle size limits
  (IV), metadata validation (VI), and Docker build success (VII).
- Violations discovered post-merge MUST be tracked as high-priority
  bugs and resolved within the current sprint.

## Amendment Procedure

- Amendments to this constitution require: a written proposal, a
  review period of at least 3 business days, and documented
  approval from the project lead.
- Every amendment MUST include a migration plan for existing code
  that conflicts with the new or changed principle.
- Version numbering follows semantic versioning:
  - **MAJOR**: Principle removed or redefined in a backward-
    incompatible way.
  - **MINOR**: New principle added or existing principle materially
    expanded.
  - **PATCH**: Clarifications, typo fixes, non-semantic wording
    changes.

## Governance

This constitution is the highest-authority document for development
decisions in the KBase project. When a disagreement arises between
this constitution and any other project document, the constitution
prevails.

All developers MUST read this constitution before their first
contribution. Ignorance of a principle does not excuse a violation.

**Version**: 1.1.0 | **Ratified**: 2026-03-19 | **Last Amended**: 2026-03-21
