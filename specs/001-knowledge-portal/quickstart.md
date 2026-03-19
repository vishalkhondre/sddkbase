# Quickstart: SDD Knowledge Portal

**Branch**: `001-knowledge-portal`
**Date**: 2026-03-19

## Prerequisites

- Node.js 20+ and npm
- Docker (for production builds)

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open in browser
open http://localhost:3000
```

The dev server watches for file changes in `content/`, `public/`,
and `src/` — hot-reloads on save.

## Adding Content

1. Create a Markdown file in the appropriate `content/` subdirectory:

```markdown
---
title: "Getting Started with SpecKit"
summary: "A beginner's guide to using GitHub SpecKit for spec-driven development."
tags: ["speckit", "getting-started"]
roles: ["developer", "business-analyst"]
tools: ["speckit"]
contentType: "training-material"
status: "published"
lastUpdated: "2026-03-19"
author: "Vishal"
featured: true
journeyStage: "getting-started"
---

Your content here in Markdown format...
```

2. (Optional) Add images to `public/images/` and reference them in
   Markdown as `![alt](/images/your-image.png)`.

3. (Optional) Add downloadable files to `public/assets/` and
   reference them in the `attachments` frontmatter field.

4. The dev server auto-refreshes. Verify your content renders
   correctly and appears in the correct category and role views.

## Validating Content

```bash
# Run the build to trigger frontmatter validation
npm run build

# Check console output for:
# - Warnings about unknown vocabulary values
# - Warnings about missing referenced images
# - Errors about duplicate slugs (will fail the build)
# - Warnings about draft or malformed items (excluded from output)
```

## Running Tests

```bash
# Unit and component tests
npm run test

# E2E tests (requires build first)
npm run build
npm run test:e2e
```

## Docker Build & Deploy

```bash
# Build the Docker image
docker build -t kbase-portal .

# Run locally
docker run -p 3000:80 kbase-portal

# Run with custom configuration
docker run -p 8080:80 \
  -e PORT=80 \
  -e BASE_PATH=/ \
  kbase-portal

# Using Docker Compose
docker compose up
```

## Updating Controlled Vocabularies

Edit the JSON files in `metadata/`:

- `metadata/tags.json` — available tags
- `metadata/roles.json` — available roles
- `metadata/tools.json` — available tools

Each file is a JSON array of objects with `id` and `label` fields.
After editing, rebuild to pick up changes.

## Defining Learning Paths

Edit `metadata/learning-paths.json`:

```json
[
  {
    "name": "getting-started-with-sdd",
    "description": "A guided introduction to Spec-Driven Development",
    "slugs": [
      "what-is-sdd",
      "your-first-constitution",
      "writing-specs-with-speckit",
      "planning-and-tasks"
    ]
  }
]
```

Each slug must match the filename (without `.md`) of a published
content item.

## Project Structure

```
kbase/
├── content/                  # Markdown content files
│   ├── home-intro.md         # Home page SDD introduction
│   ├── training/
│   ├── knowledge-base/
│   ├── sops/
│   ├── cheat-sheets/
│   ├── constitutions/
│   ├── templates/
│   ├── tool-guides/
│   ├── playbooks/
│   ├── blogs/
│   └── slides/
├── public/                   # Static assets
│   ├── images/
│   ├── assets/
│   └── thumbnails/
├── metadata/                 # Controlled vocabularies & paths
│   ├── tags.json
│   ├── roles.json
│   ├── tools.json
│   └── learning-paths.json
├── src/
│   ├── app/                  # Next.js App Router pages
│   ├── components/           # Shared UI components
│   ├── lib/                  # Content loading, search, validation
│   └── types/                # TypeScript type definitions
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

## Environment Variables

| Variable    | Default | Description                          |
| ----------- | ------- | ------------------------------------ |
| PORT        | 80      | Nginx listen port inside container   |
| BASE_PATH   | /       | URL base path (for reverse proxies)  |
