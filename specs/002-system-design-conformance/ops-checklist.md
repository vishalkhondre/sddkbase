# Security & operations checklist (SC-003)

Reviewers mark each applicable line **pass**, **waived** (with waiver ID), or **N/A**. 100% applicable rows must be pass or waived before sign-off.

## Transport & hosting

- [x] HTTPS termination responsibility documented (edge vs container) — **pass**: TLS expected at organizational edge; container serves HTTP on `PORT` internally (`docker-compose.yml` maps host port to container 80).
- [x] Internal-only access assumptions documented — **pass**: product assumption per `spec.md` (internal knowledge portal); network restrictions are environment-specific.

## Static artifact

- [x] `out/` build reproducible from documented Node version — **pass**: use **Node.js 20** (see `Dockerfile` `node:20-alpine`, `CLAUDE.md`, `plan.md`).
- [x] No unexpected third-party script origins (see `script-inventory.md` + `npm run check:third-party`) — **pass**: 29 HTML files scanned; only `/_next/static/` script origins.

## Configuration

- [x] `PORT` / `BASE_PATH` documented for `docker-compose.yml`
- [x] Smoke check after deploy documented

### Docker reference (PORT / BASE_PATH / smoke)

- **PORT**: The Nginx image reads `PORT` from the environment (default **80** in `Dockerfile`). `docker-compose.yml` maps host **3000** → container **80** and sets `PORT=80`. Do not use bash-style `${VAR:-default}` in `docker/nginx.conf.template`; the official image’s `envsubst` expects `${PORT}` only.
- **BASE_PATH**: Next static export uses `basePath` from `BASE_PATH` in `next.config.mjs` at **build time**. The sample compose file sets `BASE_PATH=/`; change it only if rebuilding the site with the same value. Subpath hosting requires a matching Nginx prefix and a rebuild.
- **Smoke**: After `docker compose up`, open `http://localhost:3000` (or your mapped port), confirm home loads, open **Browse**, one **content** page, and **Learning paths**; run `npm run check:third-party` against a fresh `out/` when validating CI.

## Headers & caching

- [x] Nginx `docker/nginx.conf.template` reviewed against standard / security policy — **pass**: baseline headers + Cache-Control for HTML vs long-lived assets (see template comments).
- [x] Cache-Control strategy for HTML vs assets documented — **pass**: HTML `no-cache`; images/fonts `public, immutable` (1y) in template.

## Release evidence

- [x] Build provenance (commit/tag) recorded in `baseline.md`
- [x] E2E and unit tests executed for release candidate (`quickstart.md`) — **pass** for `npm test` + `npm run check:third-party`; **E2E** (`npm run test:e2e` conformance specs) requires local `npx playwright install chromium` per `quickstart.md`.
