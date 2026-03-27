# Data Model: Rich Content Hub

**Feature**: 002-rich-content-hub
**Date**: 2026-03-19
**Source**: spec.md (Content Model Updates section)

## Changes from Feature 1 Data Model

This feature extends the existing content model with minimal additions.
No existing fields are modified or removed.

## Updated Entity: ContentItem

### New Optional Field

| Field    | Type   | Constraint                     | Description                                        |
| -------- | ------ | ------------------------------ | -------------------------------------------------- |
| slideUrl | string | Required when contentType = slides | Relative path to HTML slide file in public/assets/slides/ |

**Validation rules**:
- `slideUrl` MUST be present when `contentType` is `slides`
- `slideUrl` path MUST point to a file that exists in `public/assets/slides/`
  at build time (warn if missing, do not fail build)
- `slideUrl` MUST end with `.html`

### Existing Fields (unchanged)

All fields from Feature 1 `data-model.md` remain unchanged:
title, summary, tags, roles, tools, contentType, status, lastUpdated,
author, featured, thumbnail, attachments, relatedSlugs, journeyStage,
learningPath, order, category.

## New Entity: ContentTypeIcon

A mapping from content type identifiers to visual icon metadata.
Stored as a configuration object in source code (not a content file).

| Field      | Type   | Description                           |
| ---------- | ------ | ------------------------------------- |
| id         | string | Content type identifier (e.g., "sop") |
| label      | string | Display label (e.g., "SOP")           |
| icon       | string | Icon component name                   |
| accentColor| string | Tailwind color class (e.g., "blue")   |

### Initial Icon Mapping

| id                | label              | icon               | accentColor |
| ----------------- | ------------------ | ------------------ | ----------- |
| training-material | Training Material  | GraduationCapIcon  | indigo      |
| knowledge-base    | Knowledge Base     | LibraryIcon        | purple      |
| sop               | SOP                | ClipboardIcon      | green       |
| cheat-sheet       | Cheat Sheet        | ZapIcon            | amber       |
| constitution      | Constitution       | ScaleIcon          | slate       |
| template          | Template           | FileIcon           | cyan        |
| tool-guide        | Tool Guide         | WrenchIcon         | orange      |
| playbook          | Playbook           | PlayIcon           | rose        |
| blog              | Blog               | PenIcon            | sky         |
| slides            | Slides             | PresentationIcon   | violet      |
| diagram-asset     | Diagram / Asset    | ImageIcon          | emerald     |

## New Entity: Callout

Derived at render time from Markdown blockquotes with alert prefixes.
Not stored as data — exists only in the rendering pipeline output.

| Field       | Type   | Description                          |
| ----------- | ------ | ------------------------------------ |
| type        | string | One of: note, tip, important, warning, caution |
| content     | string | HTML content of the callout body     |

### Callout Type Styling

| Type      | Accent Color | Icon           | Background   |
| --------- | ------------ | -------------- | ------------ |
| note      | blue         | Info circle    | blue-50      |
| tip       | green        | Lightbulb      | green-50     |
| important | purple       | Alert circle   | purple-50    |
| warning   | amber        | Alert triangle | amber-50     |
| caution   | red          | Octagon        | red-50       |

Note: The spec uses `[!INFO]` — this maps to the `note` type
(consistent with GitHub's alert taxonomy).

## New Static Asset Directory

```
public/
  assets/
    slides/     ← HTML slide deck files (new)
```

## Relationships

```
ContentItem (contentType: "slides")
  └── slideUrl → public/assets/slides/{filename}.html

ContentTypeIcon
  └── id → ContentItem.contentType (lookup relationship)

Callout
  └── Rendered inline within ContentItem body (no stored relationship)
```

## Controlled Vocabulary Updates

No changes to controlled vocabularies. The existing `slides` content
type and `diagram-asset` content type are already defined in Feature 1.
