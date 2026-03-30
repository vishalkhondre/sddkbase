import { Badge } from "@/components/ui/badge";

const breakpoints = [
  { name: "sm", px: "640px", cols: 4, usage: "Mobile landscape, small tablets" },
  { name: "md", px: "768px", cols: 8, usage: "Tablets, narrow desktops" },
  { name: "lg", px: "1024px", cols: 12, usage: "Standard desktops" },
  { name: "xl", px: "1280px", cols: 12, usage: "Wide desktops" },
  { name: "2xl", px: "1400px", cols: 12, usage: "Ultra-wide monitors" },
];

const componentBehaviors = [
  { component: "Sidebar", behavior: "Collapsible icon-only at md. Hidden (offcanvas) below md. Full at lg+." },
  { component: "Data Table", behavior: "Horizontal scroll below lg. Priority columns shown first. Actions collapse to overflow menu." },
  { component: "KPI Cards", behavior: "4-col at lg+, 2-col at sm, 1-col (stacked) below sm." },
  { component: "Modal", behavior: "Centered at md+. Full-screen sheet below md." },
  { component: "Filter Bar", behavior: "Inline at lg+. Stacked/collapsible at md. Drawer-based below sm." },
  { component: "Navigation Tabs", behavior: "Horizontal scroll at sm. Full tabs at md+." },
  { component: "Master-Detail", behavior: "Side-by-side at lg+. Stacked (list → detail) below lg." },
  { component: "Charts", behavior: "Full width at all sizes. Legend moves below chart at sm." },
  { component: "Form Layouts", behavior: "2-col at sm+. Single column below sm." },
  { component: "Page Header", behavior: "Title + actions inline at md+. Stacked below md." },
];

export default function ResponsivePage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Responsive Behavior</h1>
      <p className="rrds-page-subtitle">How every component adapts across the 8px grid system and 5 responsive breakpoints.</p>

      <Section title="Breakpoint System">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 text-xs font-medium text-muted-foreground">Token</th>
                <th className="text-left py-2 text-xs font-medium text-muted-foreground">Min Width</th>
                <th className="text-left py-2 text-xs font-medium text-muted-foreground">Columns</th>
                <th className="text-left py-2 text-xs font-medium text-muted-foreground">Usage</th>
              </tr>
            </thead>
            <tbody>
              {breakpoints.map((bp) => (
                <tr key={bp.name} className="border-b last:border-0">
                  <td className="py-2"><code className="text-xs font-mono bg-muted px-1.5 rounded">{bp.name}</code></td>
                  <td className="py-2 font-mono text-xs">{bp.px}</td>
                  <td className="py-2"><Badge variant="outline">{bp.cols}-col</Badge></td>
                  <td className="py-2 text-muted-foreground">{bp.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Grid Visualization">
        <div className="space-y-4">
          {[
            { label: "Mobile (4-col)", cols: 4 },
            { label: "Tablet (8-col)", cols: 8 },
            { label: "Desktop (12-col)", cols: 12 },
          ].map((g) => (
            <div key={g.label}>
              <p className="text-xs text-muted-foreground font-medium mb-1">{g.label}</p>
              <div className={`grid gap-1`} style={{ gridTemplateColumns: `repeat(${g.cols}, 1fr)` }}>
                {Array.from({ length: g.cols }, (_, i) => (
                  <div key={i} className="h-8 bg-primary/10 border border-primary/20 rounded text-[9px] flex items-center justify-center text-muted-foreground font-mono">
                    {i + 1}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Component Responsive Behavior">
        <div className="space-y-3">
          {componentBehaviors.map((c) => (
            <div key={c.component} className="flex flex-col sm:flex-row sm:items-start gap-2 pb-3 border-b last:border-0">
              <span className="text-sm font-medium sm:w-36 shrink-0">{c.component}</span>
              <span className="text-sm text-muted-foreground">{c.behavior}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Rules">
        <div className="space-y-2 text-sm">
          {[
            "Mobile-first: write base styles for mobile, then add breakpoints up.",
            "No horizontal scroll on the page — only within specific components (tables, carousels).",
            "Touch targets: minimum 44×44px on mobile.",
            "Font sizes don't change across breakpoints — only layout and spacing.",
            "Test at 320px, 768px, 1024px, and 1440px as minimum coverage.",
            "Use container queries for component-level responsiveness when available.",
          ].map((r, i) => (
            <div key={i} className="flex gap-2">
              <span className="text-muted-foreground shrink-0">{i + 1}.</span>
              <span>{r}</span>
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
