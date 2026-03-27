import { Badge } from "@/components/ui/badge";

export default function VersioningPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Versioning & Contribution</h1>
      <p className="rrds-page-subtitle">How RRDS is versioned, how teams contribute, and the governance model.</p>

      <Section title="Versioning Strategy">
        <div className="space-y-4">
          <div className="bg-muted/30 rounded-lg p-4 border-l-4 border-primary">
            <p className="text-sm font-semibold">Semantic Versioning (SemVer)</p>
            <p className="text-xs text-muted-foreground mt-1">RRDS follows <code className="bg-muted px-1 rounded">MAJOR.MINOR.PATCH</code> versioning.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { version: "MAJOR", desc: "Breaking changes. Component API changes, token renames, removed components.", example: "1.0 → 2.0", color: "border-destructive" },
              { version: "MINOR", desc: "New components, new variants, new tokens. Backward-compatible additions.", example: "1.0 → 1.1", color: "border-warning" },
              { version: "PATCH", desc: "Bug fixes, accessibility improvements, documentation updates.", example: "1.0.0 → 1.0.1", color: "border-success" },
            ].map((v) => (
              <div key={v.version} className={`border-l-4 ${v.color} pl-3 py-2`}>
                <p className="text-sm font-semibold">{v.version}</p>
                <p className="text-xs text-muted-foreground mt-1">{v.desc}</p>
                <code className="text-[10px] font-mono mt-1 block text-muted-foreground">{v.example}</code>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Current Version">
        <div className="flex items-center gap-3">
          <Badge className="text-lg px-4 py-1">v1.0.0</Badge>
          <div>
            <p className="text-sm font-medium">Production Ready</p>
            <p className="text-xs text-muted-foreground">Initial release — all mandatory components complete</p>
          </div>
        </div>
      </Section>

      <Section title="Changelog">
        <div className="space-y-4">
          {[
            { version: "v1.0.0", date: "March 2026", changes: ["All foundation pages complete", "Full component library (40+ components)", "Enterprise patterns: filter bar, master-detail, command palette", "3 sample screens: Dashboard, Asset Management, User Management", "Governance documentation"] },
            { version: "v1.1.0", date: "Planned", changes: ["Dark mode support", "Additional sample screens", "Code snippet export", "Figma integration"] },
            { version: "v2.0.0", date: "Planned", changes: ["Component API standardization", "Theming engine", "Multi-brand support", "Design token export (JSON/CSS)"] },
          ].map((v) => (
            <div key={v.version} className="border-l-2 border-primary pl-4 pb-4 last:pb-0">
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline">{v.version}</Badge>
                <span className="text-xs text-muted-foreground">{v.date}</span>
              </div>
              <ul className="space-y-1">
                {v.changes.map((c) => (
                  <li key={c} className="text-sm text-muted-foreground">• {c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Contribution Model">
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { role: "Design System Team", responsibilities: ["Core component development", "Token management", "Breaking change decisions", "Documentation maintenance", "Accessibility audits"] },
              { role: "Product Teams", responsibilities: ["Feature requests via RFC", "Bug reports with reproduction steps", "Pattern proposals with use cases", "Adoption feedback", "Accessibility testing in context"] },
            ].map((r) => (
              <div key={r.role} className="border rounded-lg p-4">
                <p className="text-sm font-semibold mb-2">{r.role}</p>
                <ul className="space-y-1">
                  {r.responsibilities.map((resp) => (
                    <li key={resp} className="text-xs text-muted-foreground">• {resp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Contribution Workflow">
        <div className="flex flex-col gap-0">
          {[
            { step: 1, title: "Proposal", desc: "Submit an RFC (Request for Comments) with use case, API surface, and accessibility plan." },
            { step: 2, title: "Review", desc: "Design System Team reviews. Feedback loop with product team. Align on API and tokens." },
            { step: 3, title: "Implementation", desc: "Build component following anatomy model, state coverage, and accessibility checklist." },
            { step: 4, title: "Documentation", desc: "Add to design system: usage guidelines, dos/don'ts, responsive behavior, code examples." },
            { step: 5, title: "Release", desc: "Version bump, changelog entry, migration guide (if breaking). Announce to all teams." },
          ].map((s) => (
            <div key={s.step} className="flex gap-4 pb-6 last:pb-0 relative">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0">{s.step}</div>
                {s.step < 5 && <div className="w-px flex-1 bg-border mt-1" />}
              </div>
              <div className="pt-1">
                <p className="text-sm font-semibold">{s.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Governance Principles">
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            { principle: "Consistency over novelty", desc: "Reuse existing patterns before creating new ones." },
            { principle: "Accessibility is non-negotiable", desc: "WCAG AA compliance for every component, every release." },
            { principle: "Document everything", desc: "If it's not documented, it doesn't exist." },
            { principle: "Deprecate, don't delete", desc: "Mark components deprecated for 2 versions before removal." },
            { principle: "Test in context", desc: "Components must work in real product screens, not just isolation." },
            { principle: "One source of truth", desc: "This design system is the canonical reference. No forks." },
          ].map((p) => (
            <div key={p.principle} className="border-l-2 border-secondary pl-3 py-1">
              <p className="text-sm font-medium">{p.principle}</p>
              <p className="text-xs text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-4">{title}</h2>
      <div className="rrds-card">{children}</div>
    </div>
  );
}
