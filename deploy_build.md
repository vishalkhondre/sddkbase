# Portal deploy build — static export to `out/`

**Audience:** Portal builder (Next.js app). Use this whenever **new content is registered** (metadata + assets) and you need a fresh static site under `out/` for hosting or release.

**Not covered here:** Content authoring (`content/**` file creation) — that is the content author’s job. This document assumes `content/metadata/{slug}.json` and primary files under `content/` are already correct.

---

## 1. Preconditions

1. **Metadata** lives in [`content/metadata/`](content/metadata/) and matches the Zod schema in [`src/lib/schemas/content-item.ts`](src/lib/schemas/content-item.ts) (validated at catalog load).
2. **`file`** in metadata is a **repo-relative path** that exists on disk (e.g. `content/slides/my-deck.html`). If the path is wrong, the detail page shows *“HTML file is not yet on the server”* even after a build.
3. **`tags`** use ids from [`config/tags.json`](config/tags.json); **`category`** and **`roles`** match [`config/categories.json`](config/categories.json) and [`config/roles.json`](config/roles.json).
4. Curated surfaces: add entries to [`config/info-map.json`](config/info-map.json) or [`config/learning-paths.json`](config/learning-paths.json) when the item must appear there (not automatic from metadata alone).

Optional quick check (all metadata `file` paths exist):

```bash
node -e "const fs=require('fs');const p=require('path');let b=[];for(const n of fs.readdirSync('content/metadata')){if(!/^B(?:\\d{2}-|-UX-\\d{2}-).+\\.json$/i.test(n))continue;const j=JSON.parse(fs.readFileSync(p.join('content/metadata',n)));if(j.file&&!fs.existsSync(j.file))b.push([n,j.file]);} if(b.length){console.error(b);process.exit(1);} console.log('OK');"
```

---

## 2. Build command (required)

From the repository root:

```bash
npm run build
```

**Why `npm run build`:** `package.json` defines **`prebuild`**, which runs **before** `next build`:

| Step | Script | What it does |
|------|--------|----------------|
| 1 | [`scripts/sync-public-content.mjs`](scripts/sync-public-content.mjs) | Copies **`content/` → `public/content/`** (recursively, **excludes `content/metadata`**). |
| 2 | [`scripts/build-catalog-data.mjs`](scripts/build-catalog-data.mjs) | Reads **`content/metadata/*.json` → `public/_data/catalog.json`**. |
| 3 | [`scripts/build-search-index.mjs`](scripts/build-search-index.mjs) | Writes **`public/_data/search-index.json`**. |
| 4 | `next build` | With [`output: 'export'`](next.config.mjs), emits the static site to **`out/`**. |

**Do not** rely on plain `next build` if lifecycle hooks are skipped — `public/content/` and `public/_data/` may be stale.

**Local dev:** `npm run dev` runs **`predev`** (same three steps as `prebuild`), then the dev server.

---

## 3. What lands in `out/`

- **Assets:** `out/content/...` mirrors synced files (slides, docx paths as copied, diagrams, etc.). Metadata JSON is **not** copied as loose files; it is folded into the app via loaders + `catalog.json`.
- **Catalog / search:** `out/_data/catalog.json`, `out/_data/search-index.json`.
- **HTML routes:** App Router pages become files such as `out/content/{slug}.html` (exact shape depends on route structure; search `out/content/` for the slug).
- **`out/`**, **`public/content/`**, and **`public/_data/`** are typically gitignored — CI or release must run **`npm run build`** to produce deployable artifacts.

---

## 4. Post-build verification (spot checks)

After a successful `npm run build`, confirm the new item:

1. **Primary file:** `out/content/...` includes the path matching metadata `file` (e.g. `out/content/slides/feature_release_pipeline_v2.html`).
2. **Catalog:** `out/_data/catalog.json` contains the new `slug` (search the file).
3. **Detail page:** `out/content/{slug}.html` exists (or equivalent path from build output).

---

## 5. Common failures

| Symptom | Likely cause |
|---------|----------------|
| *HTML file is not yet on the server* | Metadata `file` wrong or file missing under `content/`; or dev server started without running sync (`npm run dev` runs `predev` — if you only started Next without npm, sync may be stale). |
| Item missing on Explore | `status` not `published`, or JSON/Catalog build error; check console during `prebuild`. |
| `out/` old after content drop | Run **`npm run build`** again; don’t ship `out/` from an earlier build without rebuilding. |

---

## 6. Portal builder checklist (copy when deploying new content)

- [ ] Metadata + primary files committed or present locally under `content/`.
- [ ] `file` path in metadata exists.
- [ ] Info Map / learning paths updated in `config/` if required.
- [ ] `npm run build` completed with exit code 0.
- [ ] Verified asset + slug in `out/` (see §4).
- [ ] Hand off **`out/`** (or your host’s artifact) to deployment — not the raw `content/` tree alone.

---

*Last aligned with pipeline: `prebuild` + `output: 'export'` → `out/`.*
