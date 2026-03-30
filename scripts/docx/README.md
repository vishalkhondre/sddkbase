# DOCX build scripts

Each `build_*.js` file uses the `docx` package to emit a `.docx` under `content/...` per [CLAUDE.md](../../CLAUDE.md) (design system, validation).

**Run from the repository root** so relative paths like `content/sops/...` resolve correctly:

```bash
node scripts/docx/build_B08_sop_project_bootstrap.js
```

Validate output when applicable:

```bash
python scripts/office/validate.py content/sops/B08-sop-project-bootstrap.docx
```
