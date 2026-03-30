# Waiver log

Must-fix waivers require **both** `approver_engineering` and `approver_security_platform` before sign-off (see `spec.md` Clarifications).

## How to use this table

1. **One row per waiver** (`waiver_id` stable across the program, e.g. `WVR-001`).
2. **`gap_id`**: reference `gap-register.md` (`GAP-…`); multiple gaps may be listed in one waiver if tightly coupled.
3. **`rationale`**: risk accepted, scope deferred, or compensating control (be specific).
4. **`expiry`**: ISO date, or `null` / _until next major standard revision_ per spec edge cases.
5. **`approver_engineering`**: named engineering lead for this conformance program (written approval).
6. **`approver_security_platform`**: named security **or** platform reviewer (written approval).
7. **`approved_at`**: ISO date when **both** approvers have signed; must-fix waivers are **invalid** without both.

_Should-fix_ and _informational_ gaps may use a lighter local approval rule; record it in `rationale` if different from dual sign-off.

| waiver_id | gap_id | rationale | expiry | approver_engineering | approver_security_platform | approved_at |
|-----------|--------|-----------|--------|----------------------|----------------------------|-------------|
| _none_ | — | No active waivers for this baseline cycle. | — | — | — | — |
