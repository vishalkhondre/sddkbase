# Research: SDD Knowledge Portal

**Branch**: `001-knowledge-portal`
**Date**: 2026-03-19

## Language & Framework

**Decision**: TypeScript 5.x with Next.js 14+ (App Router, static export mode)

**Rationale**: Next.js provides built-in static site generation (SSG)
via `output: 'export'`, which produces a fully static bundle that
can be served by any web server inside a Docker container — no
Node.js runtime needed in production. TypeScript adds type safety
for content schemas and component props.

**Alternatives considered**:
- **Astro**: Strong static-first model, but smaller ecosystem for
  component reuse. Next.js has broader community support.
- **Hugo / Eleventy**: Fast static generators, but limited
  client-side interactivity for live search/filter without adding
  a separate JS framework.
- **Vite + React (SPA)**: No SSG/pre-rendering out of the box;
  would require additional tooling to meet the pre-render
  constitution principle (IV).

## Client-Side Search

**Decision**: Flexsearch for client-side full-text search with a
pre-built JSON index generated at build time.

**Rationale**: Flexsearch is lightweight (~6KB gzipped), fast
(benchmarks show sub-millisecond lookups for thousands of documents),
and supports fuzzy matching. The index is generated during the Next.js
build and shipped as a static JSON file. No server-side search
infrastructure is needed, satisfying NFR-007.

**Alternatives considered**:
- **Lunr.js**: Mature but larger index files and slower for 500+
  documents compared to Flexsearch.
- **Fuse.js**: Fuzzy search only, no full-text indexing. Poor
  performance at scale.
- **Pagefind**: Excellent for static sites but adds a WASM runtime
  dependency.

## Markdown Processing

**Decision**: gray-matter for frontmatter parsing, remark + rehype
pipeline for Markdown-to-HTML rendering.

**Rationale**: gray-matter is the de facto standard for YAML
frontmatter extraction in the Node.js ecosystem. The remark/rehype
pipeline is highly composable — plugins can be added for syntax
highlighting (rehype-highlight), heading anchors, and GFM support
without replacing the core renderer.

**Alternatives considered**:
- **MDX**: Adds JSX-in-Markdown capability but increases complexity.
  The spec allows embedded HTML in Markdown, which standard remark
  handles. MDX is over-engineering for MVP (Constitution V).
- **markdown-it**: Faster raw parsing but less composable plugin
  ecosystem than remark.

## UI Component Library

**Decision**: Tailwind CSS for styling with a custom design token
system. No third-party component library.

**Rationale**: Tailwind provides utility-first CSS that maps directly
to design tokens (colors, spacing, typography). Avoids heavy
component library dependencies (Constitution IV: minimal dependencies)
while enabling a consistent design system (Constitution III). Custom
components (Card, FilterChip, Breadcrumb, Pagination) are built
from Tailwind primitives and stored in a shared `components/`
directory.

**Alternatives considered**:
- **Shadcn/ui**: Pre-built accessible components, but adds
  significant dependency surface. Evaluate for post-MVP if component
  count grows.
- **Material UI / Chakra UI**: Heavy runtime CSS-in-JS bundles that
  conflict with performance goals.

## Static Asset Serving

**Decision**: Assets stored in `public/` directory and served
directly by the web server (Nginx) inside the Docker container.

**Rationale**: Next.js static export copies `public/` contents
directly to the output directory. Nginx serves them with proper
MIME types and caching headers. No processing pipeline needed.

## Docker & Deployment

**Decision**: Multi-stage Docker build. Stage 1: Node.js builds the
static site. Stage 2: Nginx Alpine serves the output.

**Rationale**: The production image contains only Nginx and the
static files — no Node.js runtime, no `node_modules`. This produces
a minimal image (<50MB), fast startup, and aligns with Constitution
VII (Dockerized, Ubuntu-compatible, environment-driven).

**Alternatives considered**:
- **Node.js production server**: Unnecessary overhead for serving
  static files. Larger image, slower startup.
- **Caddy**: Good alternative to Nginx but Nginx is more widely
  understood for internal deployments.

## Testing Strategy

**Decision**: Vitest for unit tests, React Testing Library for
component tests, Playwright for integration/E2E tests.

**Rationale**: Vitest is fast, TypeScript-native, and compatible
with the Next.js ecosystem. React Testing Library tests components
from the user's perspective (Constitution II: acceptance-driven).
Playwright covers full page flows (browse, search, filter, navigate)
in a real browser.

**Alternatives considered**:
- **Jest**: Slower than Vitest for TypeScript projects. Vitest is
  a drop-in replacement with better performance.
- **Cypress**: Heavier than Playwright, slower CI runs.

## Content Validation

**Decision**: Custom build-time validation script using Zod schemas
to validate frontmatter against the controlled vocabularies.

**Rationale**: Zod provides runtime type checking with excellent
error messages. The validation runs during the Next.js build phase,
failing the build for malformed metadata (FR-011) and warning for
unknown vocabulary values. No additional CI tooling needed.

## Environment Configuration

**Decision**: Environment variables injected at Docker runtime via
`docker run -e` or Docker Compose `environment:` block. Variables:
`PORT` (default 3000), `BASE_PATH` (default `/`).

**Rationale**: The Nginx config template uses `envsubst` to replace
placeholders at container startup. This keeps all environment-specific
values out of the image (Constitution VII, NFR-004).
