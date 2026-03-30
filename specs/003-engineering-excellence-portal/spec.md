# Feature Specification: Engineering Excellence Portal

**Feature Branch**: `003-engineering-excellence-portal`  
**Created**: 2026-03-21  
**Status**: Draft  
**Input**: User description: "@spec.md refer this file as specification" — source: root `spec.md` (Engineering Excellence Portal — content-driven knowledge hub).

## Clarifications

### Session 2026-03-21

- Q: What is the intended access posture for the portal catalog? → A: **Option B** — Corporate network or VPN only (no in-app authentication; access enforced outside the application).
- Q: What accessibility conformance level should acceptance use? → A: **Option B** — **WCAG 2.1 Level AA** for portal-built UI.
- Q: What is the language and locale scope? → A: **Option A** — **English only** for portal UI and catalog metadata used for display and search.
- Q: How fast should Explore update after filter, sort, or search changes? → A: **Option A** — Visible results **within one second** on a typical organization laptop at the assumed catalog size.
- Q: Which browsers are in scope for formal acceptance? → A: **Option A** — **Microsoft Edge** and **Google Chrome** only (organization-supported current versions).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Find and narrow the engineering catalog (Priority: P1)

An engineer or delivery role opens the portal and uses Explore to filter and search all registered engineering materials (documents, slides, diagrams, and similar) by category, role, delivery phase, thematic branch, domain, format, publication status, and free text. They can open a shareable link that restores the same filters and see how many items match.

**Why this priority**: Without reliable discovery, the catalog provides no value; this is the core reason people visit.

**Independent Test**: Populate a representative catalog, apply each filter dimension alone and in combination, verify counts and listed items match expectations, and confirm a copied link returns the same results for another user.

**Acceptance Scenarios**:

1. **Given** the catalog lists published and not-yet-available items, **When** the user applies filters and search, **Then** only matching items appear and the total shown reflects the current filter set.
2. **Given** the user has set several filters, **When** they copy the page address and open it elsewhere, **Then** the same filters and results are restored without extra steps.
3. **Given** filters yield no matches, **When** the user views the results area, **Then** they see a clear empty state that suggests broadening search or removing filters.

---

### User Story 2 - Open an item and get the artifact (Priority: P2)

A user opens a content detail view from the catalog. They see title, summary, category, phase, branch, format, dates (when provided), roles, tags, and related items. For published items whose file is available, they can download or open the file as appropriate; for items marked not yet available, they see status clearly and cannot download a missing file. Interactive HTML materials can be viewed in the page and opened full screen when applicable.

**Why this priority**: Discovery must terminate in trustworthy access to the right artifact and metadata.

**Independent Test**: For sample items in published and not-yet-available states, with and without files present, verify badges, actions, breadcrumbs, and related content behave per rules.

**Acceptance Scenarios**:

1. **Given** an item is published and its file exists, **When** the user opens the detail view, **Then** they can obtain the file (download or in-page viewing for supported formats).
2. **Given** an item is registered but not yet released (or its file is absent), **When** the user opens the detail view, **Then** they see a not-yet-available indication and no download for a missing file.
3. **Given** related items are defined, **When** the user views the detail page, **Then** up to four sensible related entries are shown with working navigation.

---

### User Story 3 - Land on the home page and use entry points (Priority: P3)

A user arrives at the home page and sees the portal name and positioning, primary navigation (including search entry), a phase progress summary derived from the catalog, up to three featured items, five domain cards, fourteen internal category cards plus one distinct external “Design System” card, and ten role-based entry cards. Footer links include key materials and the external design system. Mobile users use a compact navigation pattern.

**Why this priority**: The home page orients users and routes them to Explore, roadmap, and learning paths efficiently.

**Independent Test**: With configured featured slugs, domains, categories, and roles, verify section order, dynamic counts, external card behavior, and navigation targets without loading the full catalog twice inconsistently.

**Acceptance Scenarios**:

1. **Given** featured slugs are configured, **When** the user views the home page, **Then** up to three featured cards appear in order; missing entries are skipped without breaking the page.
2. **Given** domain and category cards show counts, **When** the catalog changes on a new release, **Then** counts on the home page match the integrated catalog for that release.
3. **Given** the external design system card, **When** the user activates it, **Then** it opens the organization-configured design system URL in a new browsing context and is visually distinct from internal cards.

---

### User Story 4 - Follow learning paths and the phase roadmap (Priority: P4)

A user opens Learning Paths, picks a role-specific path, and sees staged groupings of items with status visible. They open the Roadmap to see delivery phases, associated branches, and progress of published versus total items per phase and overall; they can jump to Explore filtered by phase from roadmap elements.

**Why this priority**: Supports onboarding and planning narratives after basic browse and detail flows exist.

**Independent Test**: With configured learning paths and phase definitions, verify index and role pages, broken references show safe placeholders, and roadmap numbers match the catalog.

**Acceptance Scenarios**:

1. **Given** a learning path references a missing slug, **When** the user views that path, **Then** a clear placeholder appears and the rest of the path remains usable.
2. **Given** phases and branches are configured, **When** the user views the roadmap, **Then** each phase shows progress consistent with item publication status in the catalog.

---

### Edge Cases

- Metadata exists for an item but the file is not yet present: show as not-yet-available; no download until the file exists and status allows it.
- File exists on disk but there is no catalog registration: the portal does not list it (only registered items appear).
- A category or filter has zero items: still allow navigation; Explore may show an empty or not-yet-only set as appropriate.
- Featured or learning-path references point to unknown slugs: skip or placeholder without failing the page.
- Items tagged as relevant to all roles: count toward every role-based total and filter; the dedicated “everyone” role is not shown as its own card.
- External design system URL is misconfigured or unreachable: the link still works as a normal outbound link; no requirement to health-check the destination.
- Duplicate registration identifiers: release process should detect duplicates; behavior is defined as last registration wins with a logged warning for operators.
- Shareable Explore links are for users already within the internal access boundary; they MUST NOT be treated as a substitute for network or VPN access controls.
- Pre-authored catalog artifacts (e.g., embedded interactive HTML) may not meet WCAG inside the file itself; the portal MUST still provide AA-compliant **surrounding** UI and a clear path to a full-page view of the artifact when applicable.
- Catalog or configuration text in a non-English language is a **content-supply** issue for this release: the product assumes **English**; mixed-language metadata is **not** a supported scenario for search, sort, or filter labels.
- Use in **Safari**, **Firefox**, or other browsers may work but is **not** part of the **mandatory** release acceptance matrix.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The portal MUST present the Engineering Excellence Portal identity (name, positioning, and navigation) consistently in the title area, main navigation, hero, and footer.
- **FR-002**: Main navigation MUST include Home, Explore, Learning Paths, Roadmap, and Search (search may open a dedicated find experience or focus search on Explore).
- **FR-003**: The portal MUST be navigable on small and large screens, including a compact menu pattern on small screens and touch-friendly controls.
- **FR-004**: The portal MUST integrate a catalog of engineering content items supplied with each release: each item has a stable identifier, title, summary, one category, one or more audience roles, thematic branch, delivery phase, format, publication status, and file location; optional tags, dates, featured flag, related items, and source hint are supported when provided.
- **FR-005**: On each portal release, the system MUST load the full catalog from supplied registration data and derive counts by category, role, phase, domain (from branch mapping), branch, and overall published versus total.
- **FR-006**: Items marked as relevant to all audiences MUST contribute to every role’s counts and filters except a hidden aggregate role used only for counting rules.
- **FR-007**: The home page MUST show, in order: hero with phase progress from the catalog; featured items (up to three from configuration); domain entry cards with dynamic counts; category browse including one external design system card; role entry cards with dynamic counts; footer with required links including the external design system.
- **FR-008**: The external design system MUST be reachable via one configurable base URL; the portal MUST NOT duplicate that system’s content.
- **FR-009**: Explore MUST support filtering by category, role, phase, branch, domain, format, publication status, and free-text search across title, summary, and tags; filters MUST be combinable and reflected in a shareable address.
- **FR-010**: Explore MUST offer sort options: newest first (by publication date when present), alphabetical by title, and ordering by phase then branch then title.
- **FR-011**: Content detail pages MUST show breadcrumb, full metadata, related items (up to four), and appropriate actions: obtain file for published items with files present; embedded viewing for interactive HTML where applicable; clear not-yet-available treatment otherwise.
- **FR-012**: Learning Paths MUST list configured paths by role and show staged sequences; missing slugs MUST degrade gracefully.
- **FR-013**: Roadmap MUST show delivery phases, branch groupings, and published-versus-total progress per phase and overall, with navigation into Explore filtered by phase where specified.
- **FR-014**: Content authoring, authentication, analytics, comments, runtime administration, and version history UI are out of scope for this feature; catalog changes occur through the release content supply process, not through an in-portal editor.
- **FR-015**: The portal MUST be operated as **internal-only**: intended users access it from the **corporate network or VPN**. Application-level sign-in remains out of scope (per FR-014); confidentiality and eligibility to view materials rely on **network-level** (or equivalent infrastructure) controls, not on URL secrecy alone.
- **FR-016**: All **first-party** portal user interface (navigation, home, Explore, content detail **page chrome**, Learning Paths, Roadmap, and shared components such as cards and badges) MUST conform to **WCAG 2.1 Level AA**. The **interior** of user-supplied catalog files (e.g., packaged HTML slides) is **not** required to meet AA; the portal MUST still expose those artifacts through AA-compliant surrounding pages and controls (including a discernible way to open a full-page view when the format supports it).
- **FR-017**: The portal MUST be **English-only**: all **built-in** user-visible strings and all **catalog metadata** fields used for titles, summaries, tags, and navigation-related display MUST be authored in **English**. **Multi-language** UI, locale switchers, and translated configuration are **out of scope** for this feature.
- **FR-018**: On Explore, after the user changes **filters**, **sort order**, or **search text**, the portal MUST refresh the **visible result set within one second** under typical use on a **standard organization-issued laptop**, for catalogs up to roughly **two hundred** registered items (the sizing assumption in this spec).
- **FR-019**: **Release acceptance** (including shareable-URL behavior, downloads, embeds, and WCAG checks on first-party UI) MUST be executed on **Microsoft Edge** and **Google Chrome** at the **versions IT standardizes** for internal web applications. **Safari**, **Firefox**, and other browsers are **out of scope** for mandatory pre-release sign-off (best-effort use only).
- **FR-020**: When a catalog item includes **`tags`**, each tag value MUST be a member of the **controlled vocabulary** in `config/tags.json`. Unknown tags MUST fail **build-time validation** in CI (constitution VI alignment).

### Assumptions

- Catalog registration files and content files are produced outside the portal and delivered together with each portal release; a new release picks up new or changed items without a live content database.
- The full catalog size is suitable for client-side filtering and search in the browser after load.
- **Explore responsiveness** (FR-018) is validated at **roughly low-to-mid hundreds** of items; materially larger catalogs may need a future revision of this requirement.
- One organization-specific URL is provided for the Regal Rexnord Design System (or successor) for the external card and footer.
- End users reach the portal from the **corporate network or VPN**; hosting and perimeter policy enforce that boundary.
- Accessibility acceptance applies to **portal-built** surfaces; deeply nested content inside authored binary or HTML files may lag AA and is addressed at the **source content** process, not duplicated here.
- Authors supply **English** text for configuration labels and catalog entries so search, alphabetical sort, and filters behave predictably.
- New tag values are added only by updating **`config/tags.json`** and using those ids in metadata (FR-020).
- IT may allow additional browsers internally; **product acceptance** is nonetheless defined on **Edge + Chrome** only (FR-019).

### Key Entities *(include if feature involves data)*

- **Content item**: A unit of engineering knowledge (e.g., standard, playbook, training handout); attributes include identifier, title, summary, category, roles, branch, phase, format, file path, publication status, optional tags, dates, featured flag, related identifiers, and optional source hint.
- **Catalog configuration**: Site copy; ordered lists of categories, roles, domains (with branch mapping), phases, and branches; featured item identifiers; learning path definitions per role with stages and ordered item identifiers.
- **Release bundle**: The combination of portal software plus registration data and content files supplied for that release; operators validate duplicates and broken references as part of release quality.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time user can locate a known item by title or keyword via Explore in under one minute in usability testing with a representative catalog, using **Microsoft Edge** or **Google Chrome** (organization-supported versions).
- **SC-002**: 100% of configured filter dimensions on Explore correctly restrict the visible set in automated or scripted checks against a golden catalog fixture.
- **SC-003**: Shareable Explore addresses restore the same filter set and result count in 100% of cases tested in **Microsoft Edge** and **Google Chrome** (organization-supported current versions).
- **SC-004**: For published items with files present, 100% of sampled detail pages offer a working obtain or view action; for not-yet-available or missing-file items, 100% of sampled pages show the correct status and do not offer a broken download — when tested in **Microsoft Edge** and **Google Chrome** (organization-supported current versions).
- **SC-005**: Home page dynamic counts match derived catalog totals for categories, roles, and domains on each release build verification run.
- **SC-006**: Responsive checks pass for viewports from 320px width upward: no horizontal overflow and primary actions meet a minimum 44px touch target where applicable.
- **SC-007**: Release acceptance records that the portal is designated **internal-only** (corporate network or VPN) and that shareable catalog URLs are not relied upon as the primary confidentiality control.
- **SC-008**: Release acceptance includes documented verification (e.g., agreed audit or checklist) that **primary user journeys** on **first-party** portal UI meet **WCAG 2.1 Level AA**, with no unresolved **AA**-severity defects for those surfaces, evaluated in **Microsoft Edge** and **Google Chrome** (organization-supported current versions).
- **SC-009**: Release acceptance records **English-only** language scope: no requirement for locale switching or non-English UI, and catalog metadata used for discovery is supplied in **English**.
- **SC-010**: In release testing on an **agreed reference laptop**, **at least 95%** of sampled Explore interactions (filter change, sort change, or search change) show an updated result list **within one second** while using a catalog fixture at the **assumed size** (see FR-018), in **Microsoft Edge** and **Google Chrome** (organization-supported current versions).
- **SC-011**: Release acceptance documentation names **Microsoft Edge** and **Google Chrome** (org-supported versions) as the **only** browsers required for sign-off, consistent with FR-019.
