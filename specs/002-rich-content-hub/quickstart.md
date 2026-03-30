# Quickstart: Rich Content Hub

**Feature**: 002-rich-content-hub
**Date**: 2026-03-19

## Prerequisites

- Node.js 20+
- npm 9+
- Docker (optional, for container build)
- Existing Feature 1 codebase on the `002-rich-content-hub` branch

## 1. Install New Dependencies

```bash
npm install @tailwindcss/typography remark-gfm rehype-pretty-code \
  remark-github-blockquote-alert rehype-slug rehype-autolink-headings \
  @microflash/rehype-figure shiki
```

## 2. Configure Tailwind Typography

Add the typography plugin to `tailwind.config.ts`:

```ts
// tailwind.config.ts
plugins: [
  require('@tailwindcss/typography'),
],
```

## 3. Verify Rich Rendering

Start the dev server and verify rendering:

```bash
npm run dev
```

Open any content detail page (e.g., `http://localhost:3000/content/getting-started-with-sdd`) and verify:

- [ ] Headings have distinct sizes and anchor links
- [ ] Code blocks have syntax highlighting and copy button
- [ ] Tables have borders, header styling, and horizontal scroll
- [ ] Blockquotes with `[!INFO]`/`[!WARNING]`/`[!TIP]` render as callouts
- [ ] Images display with captions from alt text
- [ ] Article body is centered with prose-width max-width

## 4. Verify Rebrand

- [ ] Browser tab title reads "Spec-Driven Development Hub"
- [ ] Navigation bar shows "Spec-Driven Development Hub"
- [ ] Home page hero references "Spec-Driven Development Hub"
- [ ] Search codebase: `grep -r "SDD Knowledge Portal" src/` returns zero results

## 5. Verify Slide Content Type

Create a sample slide content item and place an HTML slide file:

```bash
# Place a sample HTML slide file
cp sample-slides.html public/assets/slides/sample-slides.html
```

Create `content/slides/sample-presentation.md`:
```yaml
---
title: "Sample Presentation"
summary: "A sample HTML slide presentation"
contentType: slides
slideUrl: /assets/slides/sample-slides.html
status: published
tags: [sdd-overview]
roles: [developer]
tools: []
lastUpdated: 2026-03-19
author: Team
---

This is a sample slide presentation for the SDD Hub.
```

Then verify:
- [ ] Slide card appears in the Slides category
- [ ] Detail page shows interactive iframe embed
- [ ] "Open Presentation" button opens slide deck in new tab

## 6. Verify Icons

- [ ] Home page category cards show distinct icons per content type
- [ ] Content cards show content type badges with icons
- [ ] Detail page metadata shows styled chips for roles/tools

## 7. Build and Docker

```bash
# Static build
npm run build

# Docker build and run
docker compose up --build
```

Verify:
- [ ] Build completes without errors
- [ ] All pages render correctly in production build
- [ ] Docker container serves the hub on configured PORT

## 8. Run Tests

```bash
# Unit + integration tests
npm test

# E2E tests (requires dev server or build)
npx playwright test

# Lint
npm run lint
```

All tests must pass with zero failures.
