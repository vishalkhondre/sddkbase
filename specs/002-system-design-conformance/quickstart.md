# Quickstart: Conformance Work (002-system-design-conformance)

## Prerequisites

- Node.js 20+, repo on branch `002-system-design-conformance` (or merge target).  
- Read `spec.md`, `plan.md`, `research.md`, and `reference_standards/rrxui/design_system.md` (RRDS).

## 1. Pin baseline (FR-001)

```powershell
cd c:\Users\610168492\ai\sddportal
git rev-parse HEAD
```

Copy SHA into `specs/002-system-design-conformance/baseline.md` (create when starting pack) with external doc fields set per product owner (`N/A` if none).

## 2. Build and inspect static output

```powershell
npm ci
npm run build
```

- Confirm `out/` generates without errors.  
- Grep for external script tags (should be none unless mandated):

```powershell
Get-ChildItem -Path out -Recurse -Filter *.html | Select-String -Pattern 'src="https?://'
```

Document results in `script-inventory.md`.

## 3. Run existing tests

```powershell
npm run lint
npm test
npm run test:e2e
```

## 4. E2E prerequisites

Conformance Playwright specs need browsers once per machine:

```powershell
npx playwright install chromium
```

If download fails (corporate TLS), use your org’s certificate bundle or offline browser cache per Playwright docs.

## 5. Representative pages (SC-002)

Manually verify at minimum:

- `/`  
- `/browse`  
- One `/category/[contentType]`  
- One `/role/[roleId]`  
- One `/content/[slug]`  
- One `/learning-paths` or `/learning-paths/[pathName]`

After adding axe-based tests, run:

```powershell
npm run test:e2e -- tests/e2e/conformance-a11y.spec.ts tests/e2e/conformance-external-scripts.spec.ts
```

(and fix or gap-record failures).

## 6. Third-party script scan (FR-014)

```powershell
npm run check:third-party
```

## 7. Ops checklist release gate (optional)

```powershell
$env:RELEASE_GATE = "1"
npm test
```

## 8. Docker smoke

```powershell
docker compose build portal
docker compose up portal
```

Hit `http://localhost:3000` (or mapped port). Confirm Nginx starts and pages load.

## 9. Open gaps

For each deviation from RRDS or spec, add a row to `gap-register.md` using fields in `data-model.md`.

## Next steps

- Follow **`tasks.md`** in priority order (see **Phase 2 Planning Note** in `plan.md`).  
- Use **`/speckit.implement`** or execute tasks manually.
