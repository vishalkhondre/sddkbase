# Data Model: SDD Knowledge Portal

**Branch**: `001-knowledge-portal`
**Date**: 2026-03-19

## Entities

### ContentItem

The primary entity. Each instance corresponds to a single Markdown
file in the `content/` directory tree.

| Field        | Type                | Required | Validation                                   |
| ------------ | ------------------- | -------- | -------------------------------------------- |
| slug         | string              | derived  | Derived from filename; unique across all content |
| title        | string              | yes      | Non-empty, max 150 characters                |
| summary      | string              | yes      | Non-empty, max 200 characters                |
| tags         | string[]            | yes      | Each value checked against `tags.json` (warn if unknown) |
| roles        | RoleId[]            | yes      | Each value checked against `roles.json` (warn if unknown) |
| tools        | ToolId[]            | yes      | Each value checked against `tools.json` (warn if unknown) |
| contentType  | ContentTypeId       | yes      | Must be one of the defined content type values |
| status       | "draft" \| "published" | yes   | Only "published" items appear on the portal  |
| lastUpdated  | ISO 8601 date       | yes      | Must be a valid date                         |
| author       | string              | yes      | Non-empty                                    |
| featured     | boolean             | no       | Defaults to `false`                          |
| thumbnail    | string              | no       | Relative path; validated at build time        |
| attachments  | string[]            | no       | Relative paths; validated at build time       |
| relatedSlugs | string[]            | no       | Each slug must resolve to an existing content item |
| journeyStage | JourneyStageId      | no       | Checked against defined journey stages       |
| learningPath | string              | no       | Must match a defined learning path name      |
| order        | number              | no       | Required if `learningPath` is set; positive integer |
| category     | string              | no       | Free-form sub-category                       |
| body         | string              | derived  | Markdown content after frontmatter; rendered to HTML at build time |
| filePath     | string              | derived  | Source file path relative to repository root |

**Identity**: `slug` (derived from filename, globally unique)

**Lifecycle**: draft → published (controlled by `status` field;
no in-app transitions — changed via Git commit)

### LearningPath

Defined in `config/learning-paths.json` (current portal). Not a content file itself
but references ContentItems by slug. Legacy sample definitions are archived under
`docs/archive/legacy-metadata/metadata/learning-paths.json`.

| Field       | Type     | Required | Validation                                   |
| ----------- | -------- | -------- | -------------------------------------------- |
| name        | string   | yes      | Unique across all learning paths             |
| description | string   | yes      | Non-empty                                    |
| slugs       | string[] | yes      | Ordered list; each slug must resolve to an existing published ContentItem |

**Identity**: `name` (unique)

### ControlledVocabulary (tags.json, roles.json, tools.json)

Each vocabulary file is a JSON array of objects defining the allowed
values for the corresponding dimension.

| Field       | Type   | Required | Validation           |
| ----------- | ------ | -------- | -------------------- |
| id          | string | yes      | Unique within file; kebab-case |
| label       | string | yes      | Human-readable display name    |
| description | string | no       | Optional tooltip text          |

**Example** (`roles.json`):
```json
[
  { "id": "developer", "label": "Developer" },
  { "id": "qa", "label": "QA" },
  { "id": "product-owner", "label": "Product Owner" }
]
```

### SearchIndex

Generated at build time. Not stored in the repository — produced
as a static JSON artifact during the Next.js build.

| Field   | Type   | Description                                |
| ------- | ------ | ------------------------------------------ |
| slug    | string | ContentItem slug (document key)            |
| title   | string | Indexed for search                         |
| summary | string | Indexed for search                         |
| body    | string | Plain-text extraction of Markdown body     |
| tags    | string | Space-separated tag values for indexing    |

### HomeIntro

A single Markdown file at `content/home-intro.md`. No frontmatter
required — the entire file body is rendered as the SDD introduction
section on the home page.

## Relationships

```
ContentItem *--1 ContentType (contentType field)
ContentItem *--* Role (roles[] field)
ContentItem *--* Tool (tools[] field)
ContentItem *--* Tag (tags[] field)
ContentItem *--0..1 JourneyStage (journeyStage field)
ContentItem *--0..1 LearningPath (learningPath field)
ContentItem *--* ContentItem (relatedSlugs[] → slug)
LearningPath 1--* ContentItem (slugs[] → slug, ordered)
```

## Build-Time Validation Rules

1. Every ContentItem with `status: "published"` MUST have all
   required fields populated with valid values.
2. Slugs MUST be unique across the entire `content/` tree. Duplicate
   slugs cause a build failure.
3. `relatedSlugs` entries MUST resolve to existing published
   ContentItems. Unresolvable slugs log a warning and are excluded
   from the related content section.
4. `thumbnail` and `attachments` paths MUST point to files that exist
   in the repository. Missing files log a build warning.
5. LearningPath `slugs` entries MUST resolve to published
   ContentItems. Missing items log a warning and are skipped in the
   path rendering.
6. Vocabulary values not present in the corresponding JSON file log
   a warning but do not block publication.
7. Items with `status: "draft"` or with malformed/missing required
   fields are excluded from the build output and logged as warnings.
