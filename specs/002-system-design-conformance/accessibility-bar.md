# Accessibility bar (FR-012, FR-013)

## accessibility_bar

**`wcag_2_1_aa_default`**

The approved in-repo experience standard (`reference_standards/rrxui/design_system.md`) defines accessibility expectations; where it does **not** state a numeric WCAG level for a given check, the conformance program applies **WCAG 2.1 Level AA** on the representative page set (per `spec.md` Clarifications, Option B).

## themes_evaluated

Themes **documented** in RRDS (`design_system.md` § Dark Mode) that were **in scope** for this cycle:

- **Light** (default) — `ThemeProvider` defaultTheme `light`
- **Dark** — class-based via `next-themes` and `.dark` tokens in `src/app/globals.css`

_If the enterprise System Design mandates additional themes (e.g. high-contrast), add them here and re-run representative UX + axe checks per `spec.md`._

## Representative routes (SC-002)

Automated axe (Playwright): `tests/e2e/conformance-a11y.spec.ts` — home (`/`), browse (`/browse`), category, role, content detail, learning paths (see spec for full set). **Requires** `npx playwright install chromium` where network allows.
