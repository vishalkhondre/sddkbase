# Release acceptance — Engineering Excellence Portal

Use this template **per release** (fill dates, names, versions). Links satisfy **SC-007**, **SC-009**, **SC-011** and support **SC-008** human attestation where automated axe is not sufficient.

## Release metadata

| Field | Value |
| ----- | ----- |
| Version / tag | |
| Build / image digest | |
| Date | |
| Approver (name, role) | |

## Internal-only posture (SC-007)

- [ ] Portal is designated **internal-only** (corporate network or VPN). Network controls are documented by IT/ops (link or ticket id): _______________
- [ ] Team acknowledges that **shareable URLs are not** the primary confidentiality control.

## English-only scope (SC-009)

- [ ] No locale switcher shipped; UI strings are **English**.
- [ ] Catalog metadata used for discovery is supplied in **English** for this release.

## Browser sign-off matrix (SC-011, FR-019)

Formal acceptance executed on:

| Browser | Version (IT-standard) | Tester | Date | Pass |
| ------- | --------------------- | ------ | ---- | ---- |
| Microsoft Edge | | | | ☐ |
| Google Chrome | | | | ☐ |

_Safari / Firefox: best-effort only; not required for sign-off._

## Accessibility (SC-008)

- [ ] `tests/e2e/a11y.spec.ts` (or equivalent) passed on **Edge** and **Chrome** for: Home, Explore, content detail, learning paths, roadmap.
- [ ] No open **WCAG 2.1 AA**-severity defects on **first-party** UI (link issue tracker or “none”).

## Optional: usability (SC-001)

- [ ] Moderated session completed OR waived with product owner approval: _______________

## Sign-off

| Role | Name | Signature / date |
| ---- | ---- | ------------------ |
| Product / owner | | |
| Engineering | | |
