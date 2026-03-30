# Legacy metadata samples

Early prototypes used a root `metadata/` folder for sample vocabulary JSON (`tags.json`, `roles.json`, `tools.json`, `learning-paths.json`) and a different `learning-paths.json` shape than the live portal.

The **current** taxonomy and paths are under `config/` (`categories.json`, `roles.json`, `learning-paths.json`, etc.). Content item registration is `content/metadata/*.json`.

Files here are kept for historical reference only; do not wire them into the Next.js app.
