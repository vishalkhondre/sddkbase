# Implementation Plan: Rich Content Hub

**Branch**: `002-rich-content-hub` | **Date**: 2026-03-19 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-rich-content-hub/spec.md`

## Summary

Upgrade the existing SDD Knowledge Portal to the **Spec-Driven
Development Hub** with rich content rendering. The upgrade adds
Tailwind Typography prose styling, syntax-highlighted code blocks
with copy buttons, GitHub-style alert callouts, responsive table
containers, image figures with captions, content type icons, and a
slide embed experience — all powered by remark/rehype plugins in the
existing Markdown pipeline. The portal is rebranded throughout.

## Technical Context

**Language/Version**: TypeScript 5.x, Node.js 20+
**Primary Dependencies**: Next.js 14+ (App Router, static export), React 18, Tailwind CSS 3, @tailwindcss/typography, remark-gfm, rehype-pretty-code (Shiki), remark-github-blockquote-alert, rehype-slug, rehype-autolink-headings, @microflash/rehype-figure
**Storage**: Filesystem (Markdown files + JSON metadata); no database
**Testing**: Vitest (unit), React Testing Library (component), Playwright (E2E)
**Target Platform**: Docker container (Nginx Alpine) on Ubuntu 22.04+
**Project Type**: Static web application (SSG)
**Performance Goals**: <2s initial page load, <300ms navigation, <1s search; rich rendering must not degrade these targets
**Constraints**: No runtime server; all content baked at build time; syntax highlighting is build-time only; no MDX
**Scale/Scope**: 500+ content items, 11 content types, 10 new/upgraded components, 11 content type icons, 5 callout types

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| I. Code Quality | PASS | All new components are TypeScript with ESLint + Prettier. Icon components and remark plugins follow single-responsibility. No hardcoded values — icon mapping is config-driven. |
| II. Testing Discipline | PASS | Unit tests for remark/rehype plugins (callout transform, table wrap, figure transform). Component tests for Callout, CodeBlock, SlideEmbed, ContentTypeBadge. E2E tests for rich rendering, slide embed, and rebrand verification. Each acceptance scenario maps to a test. |
| III. UX Consistency | PASS | All rich content uses Tailwind Typography prose classes. 10 new reusable components added to shared library. Icons are consistent across cards, badges, filters, and metadata. No ad-hoc inline styling. |
| IV. Performance | PASS | Syntax highlighting is build-time (zero client JS). @tailwindcss/typography is purged in production. Slide iframes use lazy loading. Copy button is a tiny client component. No new heavy runtime dependencies. |
| V. Simplicity | PASS | Uses well-maintained remark/rehype plugins instead of custom solutions. Callout rendering leverages existing plugin (remark-github-blockquote-alert). Icon set is minimal (11 SVGs). No MDX or framework changes. |
| VI. Content Discoverability | PASS | No changes to metadata schema (slideUrl is additive). Existing search, filters, and vocabularies unchanged. Content type icons improve visual discoverability. |
| VII. Deployment | PASS | No deployment changes. Same Dockerfile, same Nginx config. New npm packages are build-time only. public/assets/slides/ is served as static files by existing Nginx config. |
| VIII. Content Presentation Quality | PASS | This feature directly implements Principle VIII. Prose typography, styled tables, callouts, figures, code blocks, and content type icons ensure no article renders as plain text. All rendering via reusable components. |

**Gate result: ALL PASS** — no violations, no complexity tracking needed.

**Post-Phase 1 re-check: ALL PASS** — design artifacts confirm compliance. Custom rehype plugins (table wrapper, figure transform) are under 20 lines each (Simplicity). New dependencies are all build-time only (Performance).

## Project Structure

### Documentation (this feature)

```text
specs/002-rich-content-hub/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   └── routes.md        # Route rendering contracts
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
src/
├── app/                          # Next.js App Router (existing)
│   ├── layout.tsx                # MODIFIED: rebrand title
│   ├── page.tsx                  # MODIFIED: rebrand hero
│   ├── content/
│   │   └── [slug]/
│   │       └── page.tsx          # MODIFIED: ProseContainer, SlideEmbed, MetadataChips
│   └── ...                       # Other pages: minor icon/badge updates
├── components/                   # Shared UI components
│   ├── Card.tsx                  # MODIFIED: add ContentTypeBadge
│   ├── CategoryCard.tsx          # MODIFIED: add content type icon
│   ├── MarkdownRenderer.tsx      # MODIFIED: upgrade to prose + rich pipeline
│   ├── FilterPanel.tsx           # MODIFIED: add icons to filter options
│   ├── Callout.tsx               # NEW: alert-style callout component
│   ├── ProseContainer.tsx        # NEW: centered prose wrapper
│   ├── CodeBlock.tsx             # NEW: syntax highlighting + copy button
│   ├── Figure.tsx                # NEW: image with figcaption
│   ├── Gallery.tsx               # NEW: responsive image grid
│   ├── SlideEmbed.tsx            # NEW: iframe + "Open Presentation" button
│   ├── ContentTypeBadge.tsx      # NEW: icon + label badge
│   ├── MetadataChip.tsx          # NEW: role/tool/tag chip
│   ├── SectionDivider.tsx        # NEW: styled horizontal rule
│   └── icons/                    # NEW: SVG icon components
│       ├── index.ts              # Icon exports
│       ├── GraduationCapIcon.tsx
│       ├── LibraryIcon.tsx
│       ├── ClipboardIcon.tsx
│       ├── ZapIcon.tsx
│       ├── ScaleIcon.tsx
│       ├── FileIcon.tsx
│       ├── WrenchIcon.tsx
│       ├── PlayIcon.tsx
│       ├── PenIcon.tsx
│       ├── PresentationIcon.tsx
│       ├── ImageIcon.tsx
│       ├── InfoIcon.tsx
│       ├── WarningIcon.tsx
│       ├── LightbulbIcon.tsx
│       ├── AlertCircleIcon.tsx
│       ├── OctagonIcon.tsx
│       ├── CopyIcon.tsx
│       └── CheckIcon.tsx
├── lib/                          # Core logic
│   ├── content.ts                # MODIFIED: parse slideUrl field
│   ├── validation.ts             # MODIFIED: validate slideUrl paths
│   ├── rehype-table-wrap.ts      # NEW: custom rehype plugin
│   └── content-type-config.ts    # NEW: icon/color mapping config
└── types/
    └── content.ts                # MODIFIED: add slideUrl to ContentItem

content/                          # MODIFIED: sample content with rich formatting
  slides/
    sample-presentation.md        # NEW: sample slides content item

public/
  assets/
    slides/                       # NEW: directory for HTML slide files
      sample-slides.html          # NEW: sample HTML slide deck

tests/
├── unit/
│   ├── validation.test.ts        # MODIFIED: slideUrl validation tests
│   └── rehype-plugins.test.ts    # NEW: custom plugin tests
├── integration/
│   ├── Callout.test.tsx          # NEW
│   ├── CodeBlock.test.tsx        # NEW
│   ├── SlideEmbed.test.tsx       # NEW
│   ├── ContentTypeBadge.test.tsx # NEW
│   └── MarkdownRenderer.test.tsx # NEW: rich rendering tests
└── e2e/
    ├── rich-content.spec.ts      # NEW: rich rendering E2E
    ├── slide-embed.spec.ts       # NEW: slide content type E2E
    └── rebrand.spec.ts           # NEW: rebrand verification E2E
```

**Structure Decision**: Same single-project structure from Feature 1.
New components are added to the existing `src/components/` directory.
New icon components go in a `src/components/icons/` subdirectory.
Custom rehype plugins go in `src/lib/`. No structural changes.

## Complexity Tracking

> No violations found — all constitution gates pass. No entries needed.
