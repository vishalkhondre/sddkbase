# Research: Rich Content Hub

**Feature**: 002-rich-content-hub
**Date**: 2026-03-19

## R1: Syntax Highlighting Approach

**Decision**: Use `rehype-pretty-code` (Shiki-based, build-time highlighting)

**Rationale**: For a static export site, all syntax highlighting happens at
build time — the browser receives pre-rendered HTML with inline styles. Shiki
(the engine behind VS Code) provides superior accuracy and supports any VS
Code theme. rehype-pretty-code wraps Shiki for rehype pipelines and is
actively maintained (v0.14.3, 208k weekly downloads). Since highlighting is
build-time only, the larger Shiki dependency does not affect client bundle
size.

**Alternatives considered**:
- `rehype-highlight` (highlight.js): Lighter, but less accurate highlighting
  and fewer themes. Better suited for client-side highlighting where bundle
  size matters. Not needed here since output is static.
- `@shikijs/rehype`: Direct Shiki rehype integration. rehype-pretty-code is
  a higher-level wrapper with better defaults (line highlighting, titles).

## R2: GitHub-Style Alert Callout Plugin

**Decision**: Use `remark-github-blockquote-alert` v2.0.0

**Rationale**: Actively maintained (220k weekly downloads), supports all five
GitHub alert types (`[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]`,
`[!CAUTION]`). Transforms blockquotes into `<div class="markdown-alert
markdown-alert-{type}">` with SVG octicon icons. Output classes are easy to
style with Tailwind.

Note: GitHub uses `[!IMPORTANT]` rather than `[!INFO]`. The spec uses
`[!INFO]` — we will map `[!INFO]` as an alias for `[!NOTE]` or add a
lightweight custom transform. The plugin supports customization via options.

**Alternatives considered**:
- `remark-github-beta-blockquote-admonitions`: Older, less maintained.
- Custom remark plugin: More control but unnecessary given the quality of
  the existing plugin.

## R3: Tailwind Typography Plugin

**Decision**: Use `@tailwindcss/typography` for prose styling

**Rationale**: The official Tailwind plugin for rich text rendering. Provides
`prose` classes that style headings, paragraphs, lists, tables, blockquotes,
code blocks, and more with consistent typography. Fully compatible with
Tailwind CSS 3. Customizable via `tailwind.config.ts` theme extension.

**Alternatives considered**:
- Custom CSS: More work, less maintainable, violates Constitution V
  (Simplicity).

## R4: GFM Support

**Decision**: Use `remark-gfm` (already implied by Feature 1)

**Rationale**: Essential for table rendering, strikethrough, task lists,
and autolinks. 13M+ weekly downloads, the standard choice. Already
compatible with the existing remark pipeline.

## R5: Heading Anchors

**Decision**: Use `rehype-slug` + `rehype-autolink-headings`

**Rationale**: Standard pairing for adding IDs and anchor links to headings.
rehype-slug (1.28M weekly downloads) generates slugified IDs; rehype-autolink-
headings (275k weekly downloads) adds clickable anchors. Enables shareable
section links. Use `behavior: 'prepend'` for anchor placement.

## R6: Image Figure/Caption Plugin

**Decision**: Use `@microflash/rehype-figure`

**Rationale**: Actively maintained rehype plugin that transforms `<img>` with
alt text into `<figure><img><figcaption>`. The older `rehype-figure` by
josestg has not been updated in 5 years. @microflash's version is current
and reliable.

**Alternatives considered**:
- `rehype-figure` (josestg): Unmaintained (5 years old).
- Custom rehype plugin: Unnecessary given the existing solution.
- `@microflash/remark-figure-caption`: Remark-level alternative; rehype
  version is preferred for post-HTML transformation.

## R7: Table Overflow Handling

**Decision**: Custom rehype plugin to wrap `<table>` in overflow container

**Rationale**: No existing plugin specifically wraps tables in a scrollable
div. A simple custom rehype plugin (10-15 lines) will wrap every `<table>`
element in a `<div class="table-overflow">` container. Tailwind's
`overflow-x-auto` handles the scroll behavior. This is simpler than
modifying @tailwindcss/typography's table styles.

**Alternatives considered**:
- CSS-only (`overflow-x: auto` on parent): Requires the parent to have a
  constrained width. Works if prose container is the parent, but explicit
  wrapper is more reliable.

## R8: Copy Button for Code Blocks

**Decision**: Client-side React component wrapping code block output

**Rationale**: rehype-pretty-code renders static HTML at build time. The copy
button must be a client-side interactive element. Implement as a CodeBlock
wrapper component that uses `navigator.clipboard.writeText()`. The button
shows a brief "Copied!" confirmation state. This is a small client component
(`'use client'`) that hydrates only on code block elements.

## Summary of New Dependencies

| Package                           | Purpose                    | Weekly Downloads |
| --------------------------------- | -------------------------- | ---------------- |
| rehype-pretty-code                | Syntax highlighting        | 208k             |
| remark-github-blockquote-alert    | Alert callouts             | 220k             |
| @tailwindcss/typography           | Prose styling              | Widely adopted   |
| remark-gfm                        | GFM tables/lists           | 13M+             |
| rehype-slug                       | Heading IDs                | 1.28M            |
| rehype-autolink-headings          | Heading anchor links       | 275k             |
| @microflash/rehype-figure         | Image figure/caption       | Active           |

All packages are actively maintained, widely used, and compatible with
the existing Next.js 14 + TypeScript + remark/rehype pipeline.
