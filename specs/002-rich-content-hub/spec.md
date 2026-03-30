# Feature Specification: Rich Content Hub

**Feature Branch**: `002-rich-content-hub`
**Created**: 2026-03-19
**Status**: Draft
**Input**: User description: "Upgrade portal to rich content rendering and rebrand to Spec-Driven Development Hub"

## Product Overview

This feature upgrades the existing SDD Knowledge Portal into the
**Spec-Driven Development Hub** — a polished, modern, and highly
readable knowledge and learning experience. The upgrade addresses two
core gaps: (1) the product name and branding do not reflect the
broader mission, and (2) article/detail pages render content as plain
HTML text blocks without the visual richness expected of a
professional documentation or learning portal.

After this feature ships, every content detail page will render with
strong typography, visual callouts, styled tables, icons, diagrams
with captions, embedded slide presentations, and consistent reading
layouts. The hub will feel presentation-ready for internal enablement
sessions and will support a dedicated "Slides" content type for
hosting browser-based HTML slide decks.

The portal remains read-only and repository-driven. No admin UI,
authentication, or CMS features are introduced.

## User Personas

All personas from Feature 1 remain unchanged:

- **Explorer**, **Role-Based Learner**, **Searcher**, and **Content
  Maintainer** — as defined in `specs/001-knowledge-portal/spec.md`.

This feature enhances the content consumption experience for all
personas, particularly Explorers and Role-Based Learners who spend
the most time reading articles and viewing presentations.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Rich Article Reading Experience (Priority: P1)

A user opens any content detail page and sees a professionally
formatted article with clear heading hierarchy, generous whitespace,
styled code blocks, blockquotes rendered as visual callouts, properly
formatted tables with responsive overflow handling, captioned images,
and visually distinct sections separated by dividers. The reading
experience matches modern documentation sites like Stripe Docs or
Next.js documentation.

**Why this priority**: Content consumption is the portal's primary
purpose. If articles render as plain text blocks, the portal fails
its core mission regardless of how well browsing and search work.

**Independent Test**: Open any existing content detail page and
verify that headings, code blocks, tables, blockquotes, lists,
images, and horizontal rules render with professional styling,
proper spacing, and consistent typography.

**Acceptance Scenarios**:

1. **Given** a content item with Markdown headings (h1-h4), **When**
   the detail page loads, **Then** headings render with distinct
   sizes, weights, spacing, and a clear visual hierarchy.
2. **Given** a content item with a Markdown table, **When** the
   detail page loads, **Then** the table renders with consistent
   borders, padding, header styling, alternating row shading, and
   horizontal scroll on narrow viewports.
3. **Given** a content item with fenced code blocks, **When** the
   detail page loads, **Then** code blocks render with a distinct
   background, monospace font, padding, and syntax highlighting.
4. **Given** a content item with a standard blockquote (no alert
   prefix), **When** the detail page loads, **Then** the blockquote
   renders with a left border accent and italic styling.
5. **Given** a content item with inline images, **When** the detail
   page loads, **Then** images render with proper max-width
   constraints, optional captions below, rounded corners, and
   responsive sizing.
6. **Given** any content detail page, **When** it loads, **Then** the
   article body is constrained to a readable max-width (prose width),
   centered on the page, with generous line-height and paragraph
   spacing.

---

### User Story 2 - Reusable Rich Content Components (Priority: P2)

Content authors can use special Markdown syntax (custom blockquote
prefixes or HTML comment directives) to render rich content
components: Info Callouts, Warning Callouts, Tip Boxes, Comparison
Grids, Diagram Blocks with captions, and Asset Galleries. These
components are rendered automatically from standard Markdown patterns
without requiring MDX or custom build tooling.

**Why this priority**: Rich components elevate content from plain
articles to structured learning material. They are the building
blocks that make the hub feel like a professional documentation
platform.

**Independent Test**: Create a content item using each rich component
syntax pattern and verify each renders correctly with appropriate
styling, icons, and layout.

**Acceptance Scenarios**:

1. **Given** a blockquote starting with `> [!NOTE]`, **When** the
   detail page loads, **Then** it renders as a note callout with a
   blue accent, info icon, and styled background.
2. **Given** a blockquote starting with `> [!WARNING]`, **When** the
   detail page loads, **Then** it renders as a warning callout with
   an amber accent, warning icon, and styled background.
3. **Given** a blockquote starting with `> [!TIP]`, **When** the
   detail page loads, **Then** it renders as a tip box with a green
   accent, lightbulb icon, and styled background.
4. **Given** an image with a caption in the alt text (format:
   `![Caption text](image-url)`), **When** the detail page loads,
   **Then** the image renders in a figure block with the caption
   displayed below as a styled figcaption.
5. **Given** a content item with multiple images in sequence, **When**
   the detail page loads, **Then** they render as a responsive gallery
   grid with consistent spacing.

---

### User Story 3 - Portal Rebrand (Priority: P3)

All references to "SDD Knowledge Portal" throughout the application
are updated to "Spec-Driven Development Hub". This includes the site
title in the browser tab, the navigation bar header, the home page
hero section, footer text, HTML meta tags, and any content or
configuration files that reference the old name.

**Why this priority**: The rebrand is important for alignment and
identity but is cosmetically simpler than the rendering upgrades. It
can be delivered independently and quickly.

**Independent Test**: Search the entire codebase for "SDD Knowledge
Portal" and confirm zero occurrences. Verify the browser tab, nav
bar, home page, and footer all display "Spec-Driven Development Hub".

**Acceptance Scenarios**:

1. **Given** the portal is deployed, **When** a user opens the home
   page, **Then** the browser tab title reads "Spec-Driven
   Development Hub".
2. **Given** any page is displayed, **When** the user looks at the
   navigation bar, **Then** the site title reads "Spec-Driven
   Development Hub".
3. **Given** the home page is displayed, **When** the user reads the
   hero/introduction section, **Then** it references "Spec-Driven
   Development Hub" rather than "SDD Knowledge Portal".
4. **Given** the entire codebase, **When** a developer searches for
   "SDD Knowledge Portal", **Then** zero matches are found (excluding
   git history and the Feature 1 spec which is historical).

---

### User Story 4 - Slide Content Type and Embed Experience (Priority: P4)

The hub supports a dedicated "Slides" content type. Slide content
items reference an HTML slide deck file stored in `public/assets/slides/`.
The detail page for a slide content item displays the slide metadata,
a thumbnail preview, and an embedded iframe or a prominent "Open
Presentation" button that opens the HTML slide file in a new tab for
full-screen browser-based viewing.

**Why this priority**: Slides are a new content type that extends the
hub's capabilities. The rendering infrastructure from US1 and US2
must be in place first to ensure slides integrate with the existing
detail page layout.

**Independent Test**: Create a sample HTML slide file and a content
item of type "slides" referencing it. Verify the card shows a slide
thumbnail, the detail page shows the embed/link, and the
presentation opens correctly in a new tab.

**Acceptance Scenarios**:

1. **Given** a content item with `contentType: slides` and a
   `slideUrl` frontmatter field pointing to an HTML file in
   `public/assets/slides/`, **When** the detail page loads, **Then**
   the page displays an interactive embedded iframe of the slide deck
   (users can navigate slides via keyboard/click within the iframe)
   and a prominent "Open Presentation" button.
2. **Given** a slides content item, **When** the user clicks "Open
   Presentation", **Then** the HTML slide file opens in a new browser
   tab at full viewport size for presentation viewing.
3. **Given** a slides content item with a `thumbnail` field, **When**
   browsing the "Slides" category, **Then** the card displays the
   thumbnail image as a visual preview.
4. **Given** the browse page with filter panel, **When** a user
   filters by content type "Slides", **Then** only slide content
   items are shown.

---

### User Story 5 - Content Type Visual Distinction (Priority: P5)

Each content type has a distinct icon and color accent used
consistently across cards, category sections, metadata blocks, and
breadcrumbs. Users can visually distinguish Blog, SOP, Cheat Sheet,
Constitution Sample, Template, Tool Guide, Playbook, Diagram, and
Slides at a glance without reading the label.

**Why this priority**: Visual distinction improves scannability and
navigation speed but is a polish layer that builds on top of the
core rendering and component work.

**Independent Test**: Browse the home page and category pages,
verifying each content type displays a unique icon and color accent
on its cards and category headers.

**Acceptance Scenarios**:

1. **Given** the home page with category cards, **When** the page
   loads, **Then** each category card displays a distinct icon
   representing its content type (e.g., book for Training, clipboard
   for SOP, lightning bolt for Cheat Sheet, presentation screen for
   Slides).
2. **Given** a content listing page, **When** cards are displayed,
   **Then** each card shows a content type badge with the
   corresponding icon and color accent.
3. **Given** a content detail page, **When** the metadata section
   loads, **Then** the content type, roles, and tools are displayed
   as styled chips/badges with appropriate icons.
4. **Given** the browse page filter panel, **When** content type
   filter options are shown, **Then** each option displays its
   corresponding icon next to the label.

---

### Edge Cases

- What happens when a content item uses callout syntax (`[!INFO]`)
  but the blockquote is empty? The system MUST render an empty
  callout with the appropriate styling and icon, no error.
- What happens when a table has more columns than the viewport can
  display? The table MUST scroll horizontally within its container
  without breaking the page layout.
- What happens when a `slideUrl` references a file that does not
  exist in `public/assets/slides/`? The build MUST log a warning.
  The detail page MUST show a message indicating the presentation
  is unavailable rather than a broken iframe.
- What happens when an image in the content body fails to load? A
  styled placeholder with an alt-text label MUST be displayed
  instead of a browser-default broken image icon.
- What happens when a content item mixes multiple callout types in
  sequence? Each callout MUST render independently with its own
  styling — they do not merge or nest.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST replace all occurrences of "SDD Knowledge
  Portal" with "Spec-Driven Development Hub" in the site title,
  navigation bar, home page hero, footer, HTML meta tags, and all
  source/configuration files.
- **FR-002**: System MUST render all Markdown content with rich
  typography including distinct heading sizes (h1-h4), generous
  line-height (1.6-1.8), paragraph spacing, and a prose-width
  max-width constraint (65-75ch) centered on the page.
- **FR-003**: System MUST render Markdown tables with consistent
  borders, cell padding, header row styling (bold, background tint),
  alternating row backgrounds, and horizontal scroll overflow on
  narrow viewports.
- **FR-004**: System MUST render fenced code blocks with a distinct
  background color, monospace font, padding, border-radius, and
  syntax highlighting for common languages (JavaScript, TypeScript,
  JSON, YAML, Bash, Markdown). Each code block MUST include a copy
  button that copies the code content to the clipboard on click.
- **FR-005**: System MUST render Markdown blockquotes using
  GitHub-style alert syntax (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`,
  `[!WARNING]`, `[!CAUTION]`) as styled callout components with
  distinct colors, icons, and background tints per type. The syntax
  `[!INFO]` MUST be treated as an alias for `[!NOTE]`. Standard
  blockquotes without alert prefixes MUST render with a left border
  accent and italic styling.
- **FR-006**: System MUST render inline images with responsive
  max-width, optional captions derived from alt text, rounded
  corners, and centered layout within the prose column.
- **FR-007**: System MUST render horizontal rules (`---`) as styled
  section dividers with appropriate vertical spacing.
- **FR-008**: System MUST render ordered and unordered lists with
  proper indentation, spacing, and styled list markers.
- **FR-009**: System MUST support a `slideUrl` frontmatter field on
  content items of type "slides" pointing to an HTML file in
  `public/assets/slides/`. The detail page MUST render an interactive
  embedded iframe (users can navigate slides within the iframe via
  keyboard and click) and an "Open Presentation" button linking to
  the file in a new tab.
- **FR-010**: System MUST display distinct icons for each content
  type on category cards, content cards, metadata badges, and filter
  panel options.
- **FR-011**: System MUST display role and tool metadata as styled
  chips/badges with icons on content detail pages.
- **FR-012**: System MUST render sequential images (two or more
  images with no intervening text) as a responsive gallery grid.
- **FR-013**: System MUST ensure all article detail pages use a
  consistent reading layout: centered prose column, consistent
  header/metadata placement, consistent spacing between the
  metadata section and article body, and consistent footer/related
  content placement.
- **FR-014**: System MUST validate `slideUrl` paths at build time
  and log a warning if the referenced file does not exist in
  `public/assets/slides/`.

### Non-Functional Requirements

- **NFR-001**: Rich content rendering MUST NOT increase initial page
  load time beyond the existing 2-second target.
- **NFR-002**: Syntax highlighting MUST be loaded lazily — only when
  the page contains code blocks.
- **NFR-003**: Slide iframe embeds MUST use lazy loading
  (`loading="lazy"`) to avoid blocking page render.
- **NFR-004**: All rich content components MUST be implemented as
  reusable components in the shared component library — no ad-hoc
  inline styling.
- **NFR-005**: Table overflow containers MUST handle tables up to 12
  columns wide without breaking page layout.
- **NFR-006**: The rendering pipeline MUST remain Markdown-based
  (remark/rehype plugins) without introducing MDX or additional
  build-time framework complexity.

### Key Entities

- **Callout**: A visually styled content block derived from a
  Markdown blockquote with an alert-type prefix. Types: info,
  warning, tip, note, caution. Attributes: type, content (HTML),
  icon, accent color.
- **Slide Presentation**: An HTML file stored in
  `public/assets/slides/` that is a self-contained browser-based
  slide deck. Referenced from content items via the `slideUrl`
  frontmatter field.
- **Content Type Icon**: A visual symbol (SVG or inline icon)
  associated with each content type value in the controlled
  vocabulary. Used across cards, badges, filters, and category
  headers.
- **Figure**: An image with an associated caption, rendered as an
  HTML `<figure>` with `<figcaption>`. Derived from Markdown image
  syntax where alt text serves as the caption.

## Content Model Updates

### New Optional Frontmatter Field

| Field    | Type   | Description                                                                             |
| -------- | ------ | --------------------------------------------------------------------------------------- |
| slideUrl | string | Relative path to an HTML slide file in public/assets/slides/ (slides content type only) |

### Updated Repository Content Structure

```
public/
  assets/
    slides/          <-- NEW: HTML slide deck files
  images/
  thumbnails/
```

### Callout Syntax Convention

Content authors use GitHub-flavored alert syntax in blockquotes:

```markdown
> [!NOTE]
> This is an informational note.

> [!TIP]
> This is a helpful tip.

> [!IMPORTANT]
> This is an important callout.

> [!WARNING]
> This is a warning callout.

> [!CAUTION]
> This is a caution message.
```

The syntax `[!INFO]` is accepted as an alias for `[!NOTE]`.

Standard blockquotes without an alert prefix render with default
blockquote styling (left border accent, italic text).

### Content Type Icon Mapping

Icons are mapped to content types in a shared configuration. The
initial mapping:

| Content Type      | Icon Concept           |
| ----------------- | ---------------------- |
| training-material | Graduation cap / Book  |
| knowledge-base    | Library / Archive      |
| sop               | Clipboard / Checklist  |
| cheat-sheet       | Lightning bolt / Zap   |
| constitution      | Scale / Scroll         |
| template          | File / Document        |
| tool-guide        | Wrench / Settings      |
| playbook          | Play / Strategy        |
| blog              | Pen / Article          |
| slides            | Presentation / Monitor |
| diagram-asset     | Image / Shapes         |

## Reusable Component List

The following components MUST be implemented as shared, reusable
components:

1. **Callout** — Renders alert-style callouts (info, warning, tip,
   note, caution) with icon, accent color, and background.
2. **ProseContainer** — Wraps article content in a centered,
   max-width prose column with consistent typography.
3. **StyledTable** — Wraps Markdown-generated tables with responsive
   overflow scroll, header styling, and alternating rows.
4. **CodeBlock** — Renders fenced code blocks with syntax
   highlighting, background, and copy button.
5. **Figure** — Renders images with optional captions as
   `<figure>`/`<figcaption>` blocks.
6. **Gallery** — Renders sequential images in a responsive grid.
7. **SlideEmbed** — Renders an iframe preview of an HTML slide deck
   with an "Open Presentation" button.
8. **ContentTypeBadge** — Renders a content type label with its
   corresponding icon and color.
9. **MetadataChip** — Renders role, tool, or tag metadata as a styled
   chip with optional icon.
10. **SectionDivider** — Renders horizontal rules as styled dividers.

## Navigation Model Updates

- **Top Navigation Bar**: Site title updated from "SDD Knowledge
  Portal" to "Spec-Driven Development Hub".
- No structural navigation changes. All existing routes remain.

## Technical Implementation Guidance

### Rendering Pipeline

The rich content rendering should be implemented via remark and rehype
plugins in the existing Markdown processing pipeline:

1. **remark-gfm** — Enables GitHub-Flavored Markdown (tables,
   strikethrough, task lists, autolinks).
2. **rehype-slug** — Adds id attributes to headings for anchor links.
3. **rehype-autolink-headings** — Adds anchor links to headings.
4. **rehype-pretty-code** or **rehype-highlight** — Syntax
   highlighting for code blocks.
5. **Custom remark plugin** — Transforms GitHub-style alert
   blockquotes (`[!INFO]`, etc.) into structured callout nodes.
6. **Custom rehype plugin** — Wraps `<table>` elements in a
   responsive overflow container.
7. **Custom rehype plugin** — Transforms `<img>` elements with alt
   text into `<figure>`/`<figcaption>` blocks.

### Styling Approach

All rich content styles should use Tailwind CSS Typography plugin
(`@tailwindcss/typography`) with customized prose classes.
Component-specific styles use Tailwind utility classes. No custom CSS
files unless absolutely necessary.

### Icon Strategy

Use inline SVG icons stored as components in a shared icons
directory. Do not introduce an icon font library or large icon
package — only include icons actually used.

## Migration Notes

### Upgrading Existing Content Pages

1. **No content file changes required.** All existing Markdown
   content will automatically benefit from the upgraded rendering
   pipeline. Headings, tables, code blocks, lists, and images that
   already exist in content files will render with richer styling.
2. **Optional enhancement.** Content authors can optionally upgrade
   existing blockquotes to use callout syntax (`[!INFO]`, etc.) for
   richer rendering. Standard blockquotes continue to work.
3. **Slides content.** New slide content items require the `slideUrl`
   frontmatter field and an HTML slide file placed in
   `public/assets/slides/`.

### Codebase Changes

1. **Branding**: Global find-and-replace of "SDD Knowledge Portal"
   with "Spec-Driven Development Hub" across all source files,
   config files, and content files (excluding git history and Feature
   1 spec).
2. **MarkdownRenderer upgrade**: The existing `MarkdownRenderer`
   component must be upgraded to apply the Tailwind Typography prose
   classes and render the new rich content components.
3. **Content detail page layout**: The existing detail page must be
   updated to use the `ProseContainer` wrapper for consistent reading
   layout.
4. **Card component**: The existing `Card` component must be updated
   to display the `ContentTypeBadge` with icons.
5. **CategoryCard component**: The existing `CategoryCard` component
   must be updated to display content type icons.
6. **Content types validation**: The existing validation must be
   extended to validate `slideUrl` paths at build time.

## Assumptions

- GitHub-style alert blockquote syntax (`[!INFO]`, `[!WARNING]`,
  etc.) is adopted as the standard for callouts. This is a widely
  recognized convention supported by GitHub, Obsidian, and other
  Markdown tools.
- HTML slide files are self-contained single-file presentations
  (similar to reveal.js exported HTML). They are placed in
  `public/assets/slides/` and served as static files.
- Syntax highlighting covers the languages most commonly used in SDD
  content: JavaScript, TypeScript, JSON, YAML, Bash, and Markdown.
  Additional languages can be added later.
- The icon set is intentionally small (11 content type icons plus
  callout icons). Custom inline SVGs are preferred over icon
  libraries to minimize bundle size.
- Content authors do not need to learn new syntax beyond standard
  Markdown and the optional callout prefixes. The rendering
  upgrades are backward-compatible.

## Scope Exclusions

- MDX support or custom JSX in content files
- WYSIWYG content editing
- Automatic slide generation from Markdown
- Dark mode / theme switching
- Table of contents sidebar for long articles
- Comments, reactions, or social features
- Authentication or access control
- Print-optimized stylesheets

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All content detail pages render with consistent
  heading hierarchy, prose-width layout, and generous whitespace —
  verified by visual inspection of every content type.
- **SC-002**: Tables with 6+ columns render correctly on a 1280px
  viewport with horizontal scroll available when needed.
- **SC-003**: Code blocks render with syntax highlighting and
  distinct visual treatment — verified on code samples in at least
  3 languages.
- **SC-004**: Alert-style callouts (`[!NOTE]`, `[!TIP]`,
  `[!IMPORTANT]`, `[!WARNING]`, `[!CAUTION]`) render with distinct
  colors, icons, and backgrounds — verified by creating test content
  with all 5 callout types.
- **SC-005**: A slide content item with a valid `slideUrl` displays
  an embedded preview and functional "Open Presentation" button
  that opens the slide deck in a new tab.
- **SC-006**: Zero occurrences of "SDD Knowledge Portal" exist in
  the deployed application UI or source code (excluding git history
  and Feature 1 historical spec).
- **SC-007**: Content detail page load time remains under 2 seconds
  with rich rendering enabled.
- **SC-008**: All existing content items render correctly with the
  upgraded rendering pipeline — no regressions in content display.
- **SC-009**: Each of the 11 content types displays a distinct icon
  on cards, category pages, and metadata badges.
- **SC-010**: Content authors can publish richly formatted articles
  using only standard Markdown plus callout syntax — no special
  tooling or build steps beyond the existing workflow.

## Clarifications

### Session 2026-03-19

- Q: Should the slide iframe embed be interactive (navigable) or a static preview? → A: Interactive — users can navigate slides within the embedded iframe using keyboard and click controls.
- Q: Should the code block copy button be included now or deferred? → A: Include now — copy button ships with the CodeBlock component in this feature.

## Future Enhancements

- **Table of Contents**: Auto-generated sidebar TOC for long articles
  based on heading structure.
- **Dark Mode**: Theme toggle with dark-optimized prose styles.
- **Slide Deck Builder**: Generate HTML slides from Markdown content
  with a build-time tool.
- **Mermaid Diagrams**: Render Mermaid diagram syntax inline in
  Markdown content.
- **Search Within Slides**: Index slide content for the search
  engine.
