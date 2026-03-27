# Contract: RRDS → Portal Token Mapping

**Authority**: `reference_standards/rrxui/design_system.md` (RRDS)  
**Implementation surface**: `src/app/globals.css`, `tailwind.config.ts`, and component `className` usage

## Rules

1. **Semantic first**: UI code references **semantic** Tailwind classes mapped to CSS variables (e.g. `bg-background`, `text-foreground`, `primary`, `muted-foreground`), not raw palette names unless RRDS explicitly prescribes them for a pattern.  
2. **HSL variables**: Colors in `:root` / `.dark` use the RRDS pattern `hsl(var(--name) / <alpha-value>)` components via Tailwind.  
3. **No raw hex in JSX**: New or refactored components MUST NOT introduce inline hex/rgb except in CSS variable definitions at the token layer.  
4. **Radius and spacing**: `--radius` and spacing scale follow RRDS **8px grid** and documented radius token unless gap analysis documents an approved delta.  
5. **Typography**: Font stack matches RRDS quick reference (Inter-first with system fallbacks) via `layout.tsx` / `globals.css`.

## Mapping table (initial — extend during gap analysis)

| RRDS concept | CSS variable (example) | Tailwind usage |
|--------------|--------------------------|----------------|
| Background | `--background` | `bg-background` |
| Foreground | `--foreground` | `text-foreground` |
| Primary | `--primary` | `bg-primary`, `text-primary` |
| Primary foreground | `--primary-foreground` | `text-primary-foreground` |
| Muted | `--muted` / `--muted-foreground` | `bg-muted`, `text-muted-foreground` |
| Border / input | `--border`, `--input` | `border-border`, `border-input` |
| Radius | `--radius` | `rounded-lg` mapped to `var(--radius)` |
| Card | `--card` | `bg-card`, `text-card-foreground` |

## Verification

- **Automated**: ESLint / stylelint (if added) or custom script grep for `#RRGGBB` in `src/**/*.tsx` (allowlist `globals.css`).  
- **Manual**: Compare representative pages to RRDS **Colors** and **Typography** pages in reference app.

## Drift handling

Any intentional delta from RRDS MUST appear as a **gap record** with `severity` and approval path per spec.
