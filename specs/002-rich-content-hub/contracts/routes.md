# Route Contracts: Rich Content Hub

**Feature**: 002-rich-content-hub
**Date**: 2026-03-19

## Route Changes

This feature does NOT add or remove any routes. All existing routes
from Feature 1 remain unchanged. The changes are purely in how
content is rendered within existing pages.

### Existing Routes (unchanged)

| Route                            | Page               | Change in Feature 2       |
| -------------------------------- | ------------------ | ------------------------- |
| `/`                              | Home               | Rebrand title; icons on category cards |
| `/browse`                        | Browse All         | Icons on filter panel and cards |
| `/category/[contentType]`        | Category View      | Icons on cards            |
| `/content/[slug]`                | Content Detail     | Rich rendering, prose layout, slide embed |
| `/role/[roleId]`                 | Role View          | Icons on cards            |
| `/learning-paths`                | LP Index           | No change                 |
| `/learning-paths/[pathName]`     | LP Detail          | No change                 |

### Static Asset Routes (new)

| Route                            | Source              | Purpose                   |
| -------------------------------- | ------------------- | ------------------------- |
| `/assets/slides/{filename}.html` | public/assets/slides/ | HTML slide decks served as static files |

These are served directly by Nginx/Next.js static export — no
application route handler needed.

## Content Detail Page Rendering Contract

The content detail page (`/content/[slug]`) receives upgraded
rendering. The HTML output structure changes as follows:

### Before (Feature 1)
```html
<article>
  <div class="metadata">...</div>
  <div class="content" dangerouslySetInnerHTML={html} />
</article>
```

### After (Feature 2)
```html
<article class="prose prose-slate lg:prose-lg max-w-prose mx-auto">
  <div class="metadata">
    <ContentTypeBadge type={contentType} />
    <MetadataChip items={roles} />
    <MetadataChip items={tools} />
    ...
  </div>
  {contentType === 'slides' && <SlideEmbed slideUrl={slideUrl} />}
  <div class="prose-content">
    <!-- Rich rendered HTML with:
      - Styled headings with anchor links
      - Tables in overflow containers
      - Code blocks with syntax highlighting + copy button
      - Callout components for alert blockquotes
      - Figure/figcaption for images with alt text
      - Gallery grids for sequential images
      - Styled blockquotes, lists, dividers
    -->
  </div>
</article>
```

## Slide Embed Contract

For content items with `contentType: "slides"`:

```html
<div class="slide-embed">
  <iframe
    src={slideUrl}
    title={title}
    loading="lazy"
    class="w-full aspect-video rounded-lg border"
    allow="fullscreen"
  />
  <a
    href={slideUrl}
    target="_blank"
    rel="noopener noreferrer"
    class="button"
  >
    Open Presentation
  </a>
</div>
```

The iframe is interactive — users can navigate slides using keyboard
and click controls within the embedded view.
