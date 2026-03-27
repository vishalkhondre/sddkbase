# Quickstart: Engineering Excellence Portal

**Branch**: `003-engineering-excellence-portal`  
**Date**: 2026-03-21

## Prerequisites

- **Node.js 20+** and npm  
- **Docker** (optional, for production-like run)

## Install & dev

```bash
cd c:\Users\610168492\ai\sddportal
npm install
npm run dev
```

Open `http://localhost:3000` (or the port shown). Set env in `.env.local`:

```bash
NEXT_PUBLIC_RRDS_URL=https://your-rrds-host.example
# Optional:
# BASE_PATH=/portal
# NEXT_PUBLIC_SITE_NAME=Engineering Excellence Portal
```

## Build (static export)

```bash
npm run build
```

Output: `out/`. Ensure **`content/`** is published under **`out/content/`** (copy/symlink — see [research.md](./research.md)).

## Tests

```bash
npm run lint
npm test
npm run test:e2e
```

E2E and axe: use **Chrome** and **Edge** channels per FR-019.

## Docker

```bash
docker compose up --build
```

Compose maps host **3000** → container **80**. Pass env in compose or orchestrator (`NEXT_PUBLIC_RRDS_URL`, `BASE_PATH`).

## Add a catalog item (target model)

1. Add `metadata/B01-example.json` with required fields ([data-model.md](./data-model.md)).  
2. Add file under `content/...` when ready for download.  
3. Run `npm run build` — fix Zod/config validation errors.  

## Key paths

| Path | Role |
| ---- | ---- |
| `config/*.json` | Taxonomy, site copy, featured, learning paths, **tags** (`tags.json` vocabulary per FR-020) |
| `metadata/*.json` | Per-item registration |
| `content/` | Binary/HTML artifacts |
| `src/app/` | Routes |
| `src/lib/` | Loaders, validation, filters, search |
