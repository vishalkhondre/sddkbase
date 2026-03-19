# Route Contracts: SDD Knowledge Portal

**Branch**: `001-knowledge-portal`
**Date**: 2026-03-19

This portal is a statically exported Next.js application. All routes
are pre-rendered at build time. There is no API server — all data
is embedded in the static pages and JSON files.

## Page Routes

| Route Pattern                    | Page                  | Description                                                |
| -------------------------------- | --------------------- | ---------------------------------------------------------- |
| `/`                              | Home                  | SDD intro, featured content, category cards, role cards    |
| `/browse`                        | Browse All            | All content as paginated cards with search + filters       |
| `/browse?page=N`                 | Browse (paginated)    | Page N of browse results                                   |
| `/browse?q=keyword`              | Browse (search)       | Search results for keyword                                 |
| `/browse?role=developer&tool=X`  | Browse (filtered)     | Filtered results with URL-encoded facets                   |
| `/category/[contentType]`        | Category View         | Cards filtered by content type (e.g., `/category/sop`)     |
| `/role/[roleId]`                 | Role View             | Content curated for a role (e.g., `/role/developer`)       |
| `/content/[slug]`                | Content Detail        | Full content rendering for a single item                   |
| `/learning-paths`                | Learning Paths Index  | List of all defined learning paths                         |
| `/learning-paths/[pathName]`     | Learning Path View    | Ordered items in a learning path with position indicator   |

## URL Query Parameters (Browse page)

| Parameter | Type     | Description                             | Example                    |
| --------- | -------- | --------------------------------------- | -------------------------- |
| q         | string   | Search keyword                          | `?q=constitution`          |
| role      | string[] | Role filter (comma-separated)           | `?role=developer,qa`       |
| tool      | string[] | Tool filter (comma-separated)           | `?tool=speckit,cursor-ai`  |
| type      | string[] | Content type filter (comma-separated)   | `?type=sop,cheat-sheet`    |
| stage     | string[] | Journey stage filter (comma-separated)  | `?stage=getting-started`   |
| tag       | string[] | Tag filter (comma-separated)            | `?tag=prompting,agile`     |
| page      | number   | Page number (1-based, default 1)        | `?page=2`                  |

Multiple parameters combine with AND logic across categories and OR
logic within a category (e.g., `?role=developer,qa&tool=speckit`
means (developer OR qa) AND speckit).

## Static Data Files (generated at build time)

| Path                        | Format | Description                                       |
| --------------------------- | ------ | ------------------------------------------------- |
| `/_data/search-index.json`  | JSON   | Flexsearch index for client-side full-text search |
| `/_data/content-index.json` | JSON   | Array of all published ContentItem metadata (no body) for filtering |
| `/_data/vocabularies.json`  | JSON   | Combined roles, tools, tags, content types for filter UI |
| `/_data/learning-paths.json`| JSON   | Learning path definitions with resolved slugs     |

## Content Detail Page Contract

Each `/content/[slug]` page renders:

1. **Breadcrumb**: Home > [ContentType label] > [title]
2. **Title**: `title` field
3. **Metadata bar**: author, lastUpdated, contentType badge, role
   badges, tool badges
4. **Tags**: Rendered as clickable chips linking to
   `/browse?tag=[tagId]`
5. **Body**: Rendered Markdown/HTML
6. **Attachments**: Download links for each `attachments[]` entry
7. **Related Content**: Cards for each resolved `relatedSlugs[]` item
8. **Learning Path Nav** (if applicable): Previous/Next links with
   path position indicator
