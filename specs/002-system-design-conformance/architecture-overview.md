# Architecture overview

## Module map

| Module | Path | Responsibility |
|--------|------|----------------|
| Content load | `src/lib/content.ts` | Discover Markdown under `content/`, parse frontmatter (gray-matter), render body (`remark` / `rehype`), expose `getAllContent`, `getContentBySlug`, `getContentMeta`, `getHomeIntro`. |
| Search index build | `src/lib/search.ts` | Build Flexsearch index from serialized content for client-side search. |
| Search UI | `src/app/browse/browse-client.tsx` | Loads pre-built `SearchDocument[]`, filters slugs by query + `applyFilters`. |
| Validation | `src/lib/validation.ts` | Zod schemas for frontmatter / metadata. |
| Filters | `src/lib/filters.ts` | Facet filter logic over `ContentItemMeta`. |
| URL state | `src/lib/url-state.ts` | Serialize filter state to query string for browse. |
| Vocabularies | `src/lib/vocabularies.ts` | Load controlled labels from `config/tags.json`, `config/roles.json`, `config/tools.json`, and `config/categories.json` (plus legacy `diagram-asset` alias). |
| Theme | `src/components/theme-provider.tsx` | `next-themes` wrapper for class-based light/dark. |
| App shell | `src/app/layout.tsx` | Global header/nav/footer, `ThemeProvider`. |
| Pages | `src/app/**/page.tsx` | Static routes: home, browse, category, content detail, role, learning paths. |
| Content source | `content/` | Authoritative Markdown + YAML frontmatter. |
| Catalog JSON | `content/metadata/` | Per-item `B##-*.json` registrations (see root `spec.md` §4). |
| Portal config | `config/` | Categories, tags, roles, tools, learning paths, featured, etc. |
| Public assets | `public/` | Images and static files referenced from content. |
| Deploy | `docker/nginx.conf.template`, `Dockerfile`, `docker-compose.yml` | Static `out/` served by Nginx; envsubst for `PORT`. |

## Content loading

1. **Authoring**: contributors edit `content/**/*.md` and, when needed, catalog registrations under `content/metadata/` or values in `config/*.json`.
2. **Build time**: Next.js App Router pages call `getAllContent()` (and friends) during SSG; `remark` converts Markdown to HTML strings stored in page props / serialized output.
3. **Output**: `next build` with static export writes **`out/`** (HTML, `/_next/static/*`, copied `public/`).
4. **Runtime**: read-only; no server API for content in the container image.

## Search indexing

- **Index data**: produced at build time and embedded or loaded as static JSON where configured (browse client receives `searchDocuments` from the server bundle / page data).
- **Engine**: Flexsearch in the browser (`browse-client.tsx`) for title/summary/body/tag matching.
- **No external search SaaS** in the default pipeline.

## Build and deployment

```text
npm run build   →   out/
Dockerfile      →   multi-stage: Node builds → Nginx copies out/ → serve
docker compose  →   PORT=80 in container, publish e.g. 3000:80
```

Nginx: `try_files` for clean URLs; `/_data/` for JSON if present; gzip; Cache-Control for HTML vs long-cache assets; security headers (see `docker/nginx.conf.template`).

## Data-flow diagram

```mermaid
flowchart TB
  subgraph sources["Sources"]
    MD["content/*.md"]
    META["metadata/*.json"]
    PUB["public/*"]
  end
  subgraph build["Build (Node)"]
    NEXT["Next.js SSG"]
    LIB["src/lib/* parsers + search prep"]
  end
  subgraph artifact["Artifact"]
    OUT["out/ static HTML + _next/static"]
  end
  subgraph run["Runtime"]
    NGX["Nginx container"]
    BR["Browser: browse + Flexsearch"]
  end
  MD --> LIB
  META --> LIB
  PUB --> NEXT
  LIB --> NEXT
  NEXT --> OUT
  OUT --> NGX
  NGX --> BR
```
