# Feature Specification: SDD Knowledge Portal

**Feature Branch**: `001-knowledge-portal`
**Created**: 2026-03-19
**Status**: Draft
**Input**: User description: "Build an internal read-only knowledge portal for Spec-Driven Development and AI-Accelerated SDLC initiative"

## Product Overview

The SDD Knowledge Portal is an internal, read-only web application
that serves as the central reference hub for Spec-Driven Development
(SDD) and AI-Accelerated SDLC adoption across the organization. It
provides a curated, card-based browsing experience where team members
across all roles — Product Owner, Business Analyst, Developer, QA,
Support, Release Manager, Scrum Master, Engineering Manager, and
Architect — can discover and consume training materials, SOPs, cheat
sheets, sample constitution files, templates, tool guides, role-based
playbooks, blogs, slides, and visual assets.

Content is managed exclusively through a Git repository. The portal
is deployed as a Docker image on an internal Ubuntu server. There is
no authentication, no admin UI, and no in-browser editing. The
portal prioritizes information organization, discoverability, and
ease of consumption above all else.

## User Personas

- **Explorer** (any role): Arrives at the portal without a specific
  goal. Browses featured content, scans categories, and discovers
  relevant material through cards and tags.
- **Role-Based Learner** (PO, BA, Dev, QA, etc.): Enters through a
  role-based entry point on the home page to find content curated
  for their specific responsibilities and workflows.
- **Searcher** (any role): Knows roughly what they need. Uses
  keyword search and faceted filters (role, tool, content type,
  topic) to locate a specific piece of content quickly.
- **Content Maintainer** (portal owner / lead): Updates the Git
  repository with new or revised content, rebuilds the Docker
  image, and redeploys. Does not interact with the portal UI for
  content management.

## Information Architecture

Content is organized across four dimensions, enabling multi-faceted
discovery:

**Primary — By Content Type**:
Training Material, Knowledge Base, SOPs, Cheat Sheets, Sample
Constitution Files, Templates, Tool Guides, Role-Based Playbooks,
Blogs, Slides, PNG / Diagrams

**Secondary — By Role**:
Product Owner, Business Analyst, Developer, QA, Support, Release
Manager, Scrum Master, Engineering Manager, Architect

**Tertiary — By Tool/Platform**:
GitHub SpecKit, Cursor AI, Claude Code, GitHub Copilot, Figma,
Confluence, JIRA

**Quaternary — By Journey Stage**:
Getting Started, Standards, Design, Specification, Planning,
Development, Testing, Release, Support

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse and Discover Content (Priority: P1)

A user visits the portal home page and sees an introduction to SDD,
featured content highlights, content category cards, and role-based
entry points. They click a category or role card to browse a filtered
list of content items displayed as cards. Each card shows the title,
summary, tags, content type, role relevance, and last updated date.
They click a card to open the full content detail page.

**Why this priority**: This is the core value loop — without
browsing and discovery, the portal has no purpose. Every other
feature builds on this.

**Independent Test**: Can be fully tested by loading the home page,
clicking a category card, viewing the card listing, and opening a
content detail page. Delivers the fundamental read-only consumption
experience.

**Acceptance Scenarios**:

1. **Given** the portal is deployed with at least one published
   content item, **When** a user navigates to the home page, **Then**
   they see an introduction section explaining SDD, a featured
   content area, category cards for each content type, and role-based
   entry point cards.
2. **Given** the home page is displayed, **When** a user clicks a
   content category card (e.g., "SOPs"), **Then** they see a listing
   of all content items of that type displayed as cards with title,
   summary, tags, content type, role relevance, and last updated
   date.
3. **Given** a content listing is displayed, **When** a user clicks
   a content card, **Then** they see the full content detail page
   with rendered article body, images, linked attachments/assets,
   related content suggestions, navigation breadcrumbs, and metadata
   (tags, roles, tools, content type, updated date).
4. **Given** a content item includes images or downloadable assets,
   **When** the detail page loads, **Then** images render inline and
   downloadable files are presented as clearly labeled download
   links.

---

### User Story 2 - Search and Filter Content (Priority: P2)

A user wants to find specific content quickly. They type keywords
into a search bar and see matching results in real time. They narrow
results using faceted filters for role, tool, content type, and
topic/tag. Filters combine to intersect results (AND logic across
filter categories, OR logic within a single filter category).

**Why this priority**: Search and filtering are described as
"critical" and "first-class features." Without them, users with a
specific need cannot locate content efficiently as the content
library grows.

**Independent Test**: Can be tested by entering a keyword in the
search bar and verifying matching results appear, then applying
filters and verifying the result set narrows correctly.

**Acceptance Scenarios**:

1. **Given** the portal contains multiple content items, **When** a
   user types a keyword into the search bar, **Then** the displayed
   cards update to show only items whose title, summary, or body
   text matches the keyword.
2. **Given** search results are displayed, **When** a user selects a
   role filter (e.g., "Developer"), **Then** only content tagged with
   that role remains visible.
3. **Given** search results are displayed, **When** a user selects
   multiple filters across different categories (e.g., role =
   "Developer" AND tool = "Cursor AI"), **Then** only content
   matching ALL selected filter categories is shown.
4. **Given** a user has selected a filter within a single category
   (e.g., role = "Developer"), **When** they add another value in the
   same category (e.g., role = "QA"), **Then** content matching
   EITHER role is shown (OR logic within a category).
5. **Given** filters are active, **When** the user clears all
   filters, **Then** the full unfiltered content listing is restored.
6. **Given** a search or filter yields no results, **When** the
   results area renders, **Then** a clear "No results found" message
   is shown with a suggestion to broaden the search or clear filters.

---

### User Story 3 - Role-Based Entry Points (Priority: P3)

A user identifies with a specific role (e.g., "I am a QA Engineer")
and clicks the corresponding role card on the home page. They land
on a role-specific view that shows all content curated for that role,
organized by content type and journey stage.

**Why this priority**: Role-based entry points are explicitly called
out as an adoption driver. They turn the portal from a generic
content dump into a personalized learning experience.

**Independent Test**: Can be tested by clicking a role card on the
home page and verifying the resulting page shows only content tagged
with that role, organized into meaningful sections.

**Acceptance Scenarios**:

1. **Given** the home page is displayed, **When** a user clicks
   "I am a Developer", **Then** they see a page showing all content
   items tagged with the "Developer" role, grouped by content type.
2. **Given** a role-based view is displayed, **When** the user
   scans the page, **Then** content is organized into sections by
   content type (e.g., "Training Material", "Cheat Sheets", "SOPs")
   with cards in each section.
3. **Given** a role-based view for "Product Owner" is displayed,
   **When** there is no content tagged for that role, **Then** a
   message indicates no content is available yet for this role.

---

### User Story 4 - Featured Content and Learning Paths (Priority: P4)

The home page highlights featured content items (marked as featured
in metadata) and curated learning paths such as "Getting Started
with SDD", "Writing Better Constitutions", and "Using SpecKit
End-to-End". Users can follow a learning path to consume content
in a recommended sequence.

**Why this priority**: Featured content and learning paths elevate
the portal from a reference library to a structured learning system.
They are valuable but build on the browsing foundation.

**Independent Test**: Can be tested by verifying that featured items
appear prominently on the home page and that clicking a learning
path shows its content items in the defined order.

**Acceptance Scenarios**:

1. **Given** the portal contains items marked as featured, **When**
   the home page loads, **Then** featured items appear in a
   dedicated "Featured" section above category cards.
2. **Given** a learning path has been defined with an ordered list of
   content items, **When** a user clicks the learning path card,
   **Then** they see the content items in the defined sequence with
   navigation to move between items.
3. **Given** a learning path is displayed, **When** the user is
   viewing one item in the path, **Then** they can see their position
   in the path and navigate to the next or previous item.

---

### User Story 5 - Static Asset Hosting (Priority: P5)

The portal hosts and serves static assets including PNG images,
diagrams, slide previews, and downloadable files. Assets are
referenced from content items and can also be browsed as a
standalone "Diagrams & Assets" content category.

**Why this priority**: Asset hosting is essential for completeness
but is a supporting capability rather than a standalone user journey.

**Independent Test**: Can be tested by navigating to the assets
category, verifying asset cards display thumbnail previews, and
confirming that clicking an asset opens or downloads it correctly.

**Acceptance Scenarios**:

1. **Given** PNG images are stored in the repository assets folder,
   **When** a content item references an image, **Then** the image
   renders inline on the content detail page.
2. **Given** downloadable files (slides, templates) exist in the
   assets folder, **When** a user visits the asset's card, **Then**
   they can download the file via a clearly labeled link.
3. **Given** assets are stored in the repository, **When** a user
   browses the "Slides" or "PNG / Diagrams" category, **Then** they
   see cards with thumbnail previews for each asset.

---

### Edge Cases

- What happens when a content item has malformed or missing
  frontmatter metadata? The system MUST skip the item during build
  and log a warning indicating the file path and the missing or
  invalid fields. The item MUST NOT appear on the portal.
- What happens when the search query contains special characters?
  The system MUST sanitize input and treat special characters as
  literal text, never as executable code or regex operators.
- What happens when a content item references an image that does not
  exist? The system MUST display a placeholder or broken-image
  indicator and log a warning at build time.
- How does the system handle a content repository with zero published
  items? The home page MUST render with an empty featured section and
  a message indicating "No content published yet."
- What happens when two content items share the same slug? The build
  process MUST fail with a clear error indicating the conflicting
  file paths.

## Clarifications

### Session 2026-03-19

- Q: How are content slugs generated? → A: Slugs are derived from the Markdown filename (e.g., `getting-started.md` → `getting-started`).
- Q: What is the default sort order for content listings? → A: Most recently updated first (by `lastUpdated` descending).
- Q: What happens when content uses vocabulary values not in the controlled set? → A: Build warns but still publishes the item; a warning is logged for each unknown value.
- Q: How are large content listings presented? → A: Paginated with a fixed page size of 20 cards per page.
- Q: Where is the home page SDD introduction content stored? → A: Managed as a dedicated Markdown file in the repo (e.g., `content/home-intro.md`).

## Content Model *(mandatory)*

Each content item is a Markdown file with YAML frontmatter stored in
the Git repository under a structured `content/` directory. The
content item's **slug** is derived from its Markdown filename
(excluding the `.md` extension). For example, a file at
`content/blogs/getting-started.md` produces the slug
`getting-started`. Slugs MUST be unique across the entire content
directory; the build MUST fail if two files produce the same slug
regardless of their subdirectory.

### Required Frontmatter Fields

| Field       | Type     | Description                            |
| ----------- | -------- | -------------------------------------- |
| title       | string   | Display title of the content item      |
| summary     | string   | Short description (max 200 characters) |
| tags        | string[] | Tags from the controlled vocabulary    |
| roles       | string[] | Applicable roles from the defined set  |
| tools       | string[] | Applicable tools/platforms             |
| contentType | string   | One of the defined content type values |
| status      | string   | "draft" or "published"                 |
| lastUpdated | date     | ISO 8601 date of last content revision |
| author      | string   | Name or identifier of the content author |

### Optional Frontmatter Fields

| Field        | Type     | Description                               |
| ------------ | -------- | ----------------------------------------- |
| featured     | boolean  | Whether to highlight on the home page     |
| thumbnail    | string   | Relative path to a thumbnail image        |
| attachments  | string[] | Relative paths to downloadable files      |
| relatedSlugs | string[] | Slugs of related content items            |
| journeyStage | string   | Journey stage from the defined set        |
| learningPath | string   | Name of the learning path this belongs to |
| order        | number   | Position within a learning path           |
| category     | string   | Optional sub-category for finer grouping  |

### Controlled Vocabularies

**Content Types**: training-material, knowledge-base, sop,
cheat-sheet, constitution, template, tool-guide, playbook, blog,
slides, diagram-asset

**Roles**: product-owner, business-analyst, developer, qa, support,
release-manager, scrum-master, engineering-manager, architect

**Tools**: speckit, cursor-ai, claude-code, github-copilot, figma,
confluence, jira

**Journey Stages**: getting-started, standards, design,
specification, planning, development, testing, release, support

### Repository Content Structure

```
content/
  home-intro.md
  training/
  knowledge-base/
  sops/
  cheat-sheets/
  constitutions/
  templates/
  tool-guides/
  playbooks/
  blogs/
  slides/
public/
  images/
  assets/
  thumbnails/
metadata/
  tags.json
  roles.json
  tools.json
  learning-paths.json
```

Items with `status: "draft"` MUST be excluded from the built portal.
Only items with `status: "published"` appear on the site.

## Navigation Model

- **Top Navigation Bar**: Site title/logo, search bar, and links to
  "Home", "Browse All", and optionally "Learning Paths".
- **Home Page**: Hero section introducing SDD, featured content
  carousel/grid, content category cards, role-based entry point
  cards (e.g., "I am a Developer").
- **Browse / Category View**: Card grid of content items filtered by
  the selected category. Sidebar or top-bar filter panel with facets
  for role, tool, content type, and tag.
- **Role View**: Content curated for a specific role, grouped by
  content type sections.
- **Content Detail Page**: Breadcrumb trail (Home > Category > Item),
  full rendered content, metadata sidebar or footer, related content
  section.
- **Learning Path View**: Ordered list of content items with progress
  indicator showing current position.

Users MUST be able to reach any content item within 3 clicks from the
home page.

## Search and Filter Behavior

- **Search**: Client-side full-text search over a pre-built index
  generated at build time. The index covers title, summary, body
  text, and tags.
- **Filter Facets**: Role, Tool, Content Type, Journey Stage, Tag.
- **Filter Logic**: AND across different facet categories; OR within
  the same facet category. For example: (role = Developer OR QA) AND
  (tool = Cursor AI) returns items matching either role AND the
  specified tool.
- **Live Filtering**: Results update as filters are toggled — no
  submit button required.
- **Active Filter Display**: Selected filters are shown as removable
  chips/pills above the results. A "Clear All" action resets all
  filters.
- **Default Sort Order**: Content listings MUST default to most
  recently updated first (by `lastUpdated` descending). Search
  results also use this order (no relevance ranking in MVP).
- **Pagination**: Content listings and search results MUST be
  paginated at 20 cards per page. Page navigation controls (previous,
  next, page numbers) MUST be displayed when results exceed one page.
  The current page number MUST be reflected in the URL.
- **Empty State**: When no results match, display "No results found.
  Try broadening your search or clearing filters."
- **URL State**: Active filters and search query MUST be reflected in
  the URL so that filtered views can be bookmarked and shared.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST render a home page with an SDD
  introduction section (sourced from `content/home-intro.md`),
  featured content, content category cards, and role-based entry
  point cards.
- **FR-002**: System MUST display content items as cards showing
  title, summary, tags, content type, role relevance, and last
  updated date.
- **FR-003**: System MUST provide a content detail page that renders
  the full Markdown body, inline images, downloadable attachments,
  related content links, and navigation breadcrumbs.
- **FR-004**: System MUST provide a search bar that performs
  client-side full-text search across title, summary, body, and
  tags.
- **FR-005**: System MUST provide faceted filters for role, tool,
  content type, journey stage, and tag with AND/OR logic as defined.
- **FR-006**: System MUST reflect active search and filter state in
  the URL for bookmarking and sharing.
- **FR-007**: System MUST provide role-based landing pages showing
  content curated for each role, grouped by content type.
- **FR-008**: System MUST display featured content prominently on the
  home page based on the `featured` frontmatter flag.
- **FR-009**: System MUST support learning paths that present content
  items in a defined order with next/previous navigation.
- **FR-010**: System MUST serve static assets (images, slides,
  downloadable files) stored in the repository.
- **FR-011**: System MUST validate content frontmatter at build time
  and exclude items with `status: "draft"` or malformed metadata
  from the published site. When a content item uses vocabulary values
  (tags, roles, tools, contentType) not present in the controlled
  vocabulary files, the build MUST log a warning for each unknown
  value but MUST still publish the item.
- **FR-012**: System MUST generate a search index at build time for
  client-side search.
- **FR-013**: System MUST display related content suggestions on each
  detail page based on the `relatedSlugs` field.
- **FR-014**: System MUST show a "No results found" message with
  guidance when search or filters return zero results.
- **FR-016**: System MUST paginate content listings and search results
  at 20 cards per page with page navigation controls and the current
  page reflected in the URL.
- **FR-015**: System MUST fail the build with a clear error when two
  content items produce the same slug.

### Non-Functional Requirements

- **NFR-001**: Initial page load MUST complete within 2 seconds on a
  standard internal network connection.
- **NFR-002**: Subsequent page navigations MUST feel instant
  (< 300 ms perceived transition).
- **NFR-003**: The portal MUST run as a single Docker container on
  Ubuntu 22.04+ without additional runtime dependencies.
- **NFR-004**: All configuration (port, base URL) MUST be injected
  via environment variables — nothing hardcoded in the image.
- **NFR-005**: The portal MUST support at least 500 content items
  without degradation in build time or client-side search
  performance.
- **NFR-006**: The portal MUST be accessible and usable on desktop
  browsers (Chrome, Firefox, Edge). Mobile responsiveness is
  desirable but not required for MVP.
- **NFR-007**: The portal MUST require no database or external
  service at runtime — all content is baked into the built artifact.

### Key Entities

- **Content Item**: A single piece of content (article, SOP, cheat
  sheet, etc.) with frontmatter metadata and a Markdown body. Core
  attributes: title, summary, slug, tags, roles, tools, contentType,
  status, lastUpdated, author.
- **Content Category**: A grouping of content items by their
  contentType value. Displayed as a browsable section on the portal.
- **Learning Path**: An ordered collection of content items forming a
  guided learning sequence. Defined in a metadata file with a name,
  description, and ordered list of content slugs.
- **Tag**: A keyword from the controlled vocabulary used to classify
  content across dimensions (topic, tool, technique).
- **Role**: An organizational role that a content item is relevant
  to. Used for filtering and role-based entry points.
- **Asset**: A static file (image, slide deck, downloadable
  template) stored in the repository and served by the portal.

## Repo-Based Content Management Model

Content management follows a Git-native workflow:

1. **Author** creates or edits a Markdown file in the appropriate
   `content/` subdirectory with valid YAML frontmatter.
2. **Validate** by running the build locally — the build process
   checks frontmatter schemas and flags errors.
3. **Commit and push** the changes to the repository.
4. **Rebuild** the Docker image incorporating the updated content.
5. **Redeploy** the container on the Ubuntu host machine.

No admin UI, CMS, or database is involved. The Git repository is the
single source of truth. Rollbacks are achieved by reverting commits
and redeploying.

## Deployment Assumptions

- The portal runs as a single Docker container.
- The host machine runs Ubuntu 22.04 or later.
- A Dockerfile at the repository root builds a production-ready
  image containing all content and static assets.
- Docker Compose is provided for local development.
- Environment variables control runtime configuration (e.g., port,
  base URL path).
- No external database, API, or service is required at runtime.
- Content updates require a Docker image rebuild and redeployment.

## Assumptions

- The controlled vocabularies for tags, roles, tools, and content
  types listed in this spec are the initial set. They can be extended
  by updating the metadata JSON files in the repository.
- Thumbnail images for cards are optional. When not provided, a
  default placeholder based on content type is used.
- Learning paths are defined as JSON metadata files, not derived
  automatically from content.
- The portal serves content over HTTP on the internal network.
  HTTPS is handled by a reverse proxy if needed (out of scope).
- "Related content" is driven by explicit `relatedSlugs` in
  frontmatter, not by automatic recommendation algorithms.
- Content body is standard Markdown. Embedded HTML within Markdown
  is supported for cases like slide embeds.

## Scope Exclusions (MVP)

The following are explicitly out of scope for the MVP:

- Authentication and user management
- Admin UI or content editing in the browser
- Comments, ratings, or reactions
- Notifications
- Analytics dashboard
- Automatic content recommendations (beyond explicit relatedSlugs)
- Multi-language support
- Version history UI for content items
- Full-text search over file attachments (PDFs, slides)

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can find relevant content within 3 clicks from
  the home page.
- **SC-002**: Search results for any keyword appear within 1 second
  of typing.
- **SC-003**: The portal supports 500+ content items without
  noticeable performance degradation in browsing or searching.
- **SC-004**: New content can be published by adding a file to the
  repository and rebuilding the Docker image — no other tooling
  required.
- **SC-005**: 90% of users in a usability test can locate a specific
  content item (given its title) within 60 seconds using search or
  filters.
- **SC-006**: The portal loads and renders the home page within
  2 seconds on the internal network.
- **SC-007**: Content is consistently organized and discoverable
  across all four dimensions (type, role, tool, journey stage).

## Future Enhancements

- **Analytics**: Track page views and popular content to inform
  curation priorities.
- **Content Ratings**: Allow users to rate content helpfulness.
- **Automatic Related Content**: Use tag similarity to suggest
  related items when `relatedSlugs` is not defined.
- **Full-Text PDF Search**: Index the text content of uploaded PDF
  and slide files for search.
- **Contribution Workflow**: Allow team members to submit content
  via pull requests with a lightweight review process.
- **Notification / Changelog**: Surface recently added or updated
  content via an RSS feed or changelog page.
- **Mobile-Optimized Layout**: Responsive design for consumption on
  tablets and phones.
- **SSO Integration**: Add single sign-on if the portal needs to
  restrict access or track per-user engagement.
