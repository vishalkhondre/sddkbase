# Engineering Excellence Portal (sddportal)

Internal static knowledge portal (Next.js 14 App Router, `output: 'export'`). **FR-015**: treat as **internal-only**; do not rely on obscurity for confidentiality.

## Quickstart

Follow [specs/003-engineering-excellence-portal/quickstart.md](specs/003-engineering-excellence-portal/quickstart.md) for full setup.

```bash
npm install
cp .env.example .env.local   # optional overrides
npm run dev                  # predev syncs content + catalog + search index
npm run build                # static export to out/
```

## Environment

| Variable | Purpose |
| -------- | ------- |
| `NEXT_PUBLIC_RRDS_URL` | External RRDS link (header/footer) |
| `NEXT_PUBLIC_SITE_NAME` | Visible site title |
| `BASE_PATH` | Next.js base path for static hosting |
| `NEXT_PUBLIC_BASE_PATH` | Client-side link prefix (mirrors `BASE_PATH` in `next.config`) |
| `PORT` | Optional dev port |

## Content pipeline

- `content/` is copied to `public/content/` before build (`npm run sync:content`, wired in `prebuild` / `predev`).
- Catalog registrations live in `content/metadata/B##-*.json` (see `spec.md` §4). Build emits `public/_data/catalog.json` and `public/_data/search-index.json` (Flexsearch). The `content/metadata/` folder is not copied to `public/` (see `scripts/sync-public-content.mjs`).
- **Authoring**: DOCX generator scripts live in `scripts/docx/` — run `node scripts/docx/build_<slug>.js` from the repo root (paths assume cwd is root). Diagram source fragments for the static diagram pages live in `scripts/diagram-sources/`; regenerate portal diagram HTML with `node scripts/build-diagram-pages.mjs`.

## Tests

```bash
npm test                     # Vitest (unit + integration)
npx playwright install       # once per machine
npm run test:e2e             # Playwright against `out/` (run `npm run build` first)
```

Release checklist: [docs/release-acceptance.md](docs/release-acceptance.md). Success criteria mapping: [docs/sc-test-matrix.md](docs/sc-test-matrix.md).

## Docker

`Dockerfile` runs `npm run build`, which executes the full prebuild chain (content sync, catalog, search index) before exporting to `out/`.
