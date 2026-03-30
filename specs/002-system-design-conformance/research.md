# Research: System Design Conformance

**Feature**: `002-system-design-conformance` | **Date**: 2026-03-21

## 1. RRDS vs current portal stack

**Decision**: Align the **portal** to RRDS **visual and behavioral rules** (tokens, typography, spacing, components, a11y, motion) without migrating the app to Vite or React Router.

**Rationale**: `reference_standards/rrxui/design_system.md` prescribes React 18 + Tailwind + shadcn/Radix + `next-themes` for theming. The portal already uses React 18 + Tailwind + Next App Router. Next.js is an acceptable host for the same token and component patterns; routing APIs differ but do not change design-system conformance targets.

**Alternatives considered**: (a) Rebuild portal inside `reference_standards/rrxui` — rejected: violates simplicity, duplicates product. (b) iframe/embed reference app — rejected: not a real conformance story for users.

---

## 2. Token implementation strategy

**Decision**: Define **semantic color, radius, spacing, typography, and shadow tokens** as **CSS custom properties (HSL)** in `src/app/globals.css` (light `:root` and `.dark` blocks), then wire **Tailwind `theme.extend`** to `hsl(var(--token) / <alpha-value>)` following RRDS “never raw hex in components” rule.

**Rationale**: Matches RRDS Quick Reference and keeps static export + Tailwind purge working. Single source of truth for theme switching if dark is in scope.

**Alternatives considered**: (a) Only Tailwind hex in config — rejected: conflicts with RRDS HSL-variable rule. (b) Duplicate tokens only in Tailwind — rejected: harder to support dark/high-contrast variants.

---

## 3. Component library approach

**Decision**: **Phased alignment** — (Phase A) tokens + layout + typography on existing components; (Phase B) introduce **Radix-based shadcn-style** primitives only where gap analysis shows repeated pattern drift (buttons, inputs, dialogs) or where RRDS component APIs are specified.

**Rationale**: Full shadcn port in one pass is high churn; constitution favors incremental, test-backed changes. Gap register drives Phase B scope.

**Alternatives considered**: (a) Big-bang replace all components — higher regression risk. (b) Style-only forever — may fail RRDS interaction/state requirements.

---

## 4. Dark mode and multiple themes

**Decision**: If `design_system.md` **Dark Mode** section applies to this product (it is documented in RRDS), implement **class-based** theming with **next-themes** and validate **both** light and dark on the representative page set. If a future enterprise annex adds high-contrast only, extend `.dark` pattern or add a documented class per standard.

**Rationale**: Matches spec Clarifications (Option B) and RRDS governance.

**Alternatives considered**: Ignore dark — invalid if standard documents it. Always ship dark even if standard silent — invalid per spec.

---

## 5. Accessibility verification

**Decision**: When the standard does not define a level, automate **WCAG 2.1 Level AA** checks with **axe** in Playwright on the six+ representative routes; manual spot-check for focus order and keyboard traps on filters/search.

**Rationale**: Spec Clarifications Option B; maps to measurable SC-002.

**Alternatives considered**: Manual-only — fails testability and constitution. WCAG 2.2 as default — spec chose 2.1 AA.

---

## 6. Third-party scripts and integrations

**Decision**: Treat **Flexsearch and all npm dependencies** as **build-time/bundle** code; **conformance “third-party scripts”** means **runtime-loaded external scripts** (analytics CDNs, tags). Verify `out/` HTML has **no** `<script src="https://...">` from non-self origins unless mandated. Document inventory in conformance pack (FR-014).

**Rationale**: Matches spec Option A on third-party scripts.

**Alternatives considered**: Ban all CDN font loading — defer unless standard mandates; use self-hosted fonts if gap says so.

---

## 7. Conformance pack location and format

**Decision**: Store authoritative pack under `specs/002-system-design-conformance/` as **Markdown tables + linked checklists** (`traceability-matrix.md`, `gap-register.md`, `waiver-log.md`, `script-inventory.md`, `baseline.md`). Optional CSV export for PMO is a later task.

**Rationale**: Keeps evidence next to spec/plan; git-pin already satisfies FR-001.

**Alternatives considered**: Wiki-only — weaker version coupling to portal commit.

---

## 8. Security / Nginx alignment

**Decision**: Derive header and caching recommendations from RRDS governance + internal security baseline; implement in `docker/nginx.conf.template` where static Nginx can apply them (for example `X-Content-Type-Options`, `Referrer-Policy`, controlled `Cache-Control` already partially present). Document anything requiring **edge** (CSP nonces, WAF) as platform-owned in gap register.

**Rationale**: Static site cannot nonce inline scripts if CSP is strict—may need edge termination; plan records split of responsibility.

**Alternatives considered**: Aggressive CSP breaking Next static chunks — rejected without edge coordination.
