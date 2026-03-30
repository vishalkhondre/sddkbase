import { Monitor, Tablet, Smartphone, Laptop } from "lucide-react";

const breakpoints = [
  { name: "sm", min: "640px", icon: Smartphone, label: "Mobile (landscape)", columns: 4 },
  { name: "md", min: "768px", icon: Tablet, label: "Tablet", columns: 8 },
  { name: "lg", min: "1024px", icon: Laptop, label: "Laptop", columns: 12 },
  { name: "xl", min: "1280px", icon: Monitor, label: "Desktop", columns: 12 },
  { name: "2xl", min: "1400px", icon: Monitor, label: "Large desktop", columns: 12 },
];

const containers = [
  { breakpoint: "Default", maxWidth: "100%", padding: "16px" },
  { breakpoint: "sm (640px)", maxWidth: "100%", padding: "16px" },
  { breakpoint: "md (768px)", maxWidth: "100%", padding: "24px" },
  { breakpoint: "lg (1024px)", maxWidth: "1024px", padding: "32px" },
  { breakpoint: "xl (1280px)", maxWidth: "1280px", padding: "32px" },
  { breakpoint: "2xl (1400px)", maxWidth: "1400px", padding: "32px" },
];

const layoutPatterns = [
  { name: "Sidebar + Content", desc: "Fixed 240–280px sidebar with fluid main area. Default for dashboards and admin views.", grid: "sidebar" },
  { name: "Content Centered", desc: "Max-width container centered on page. Used for forms, settings, and documentation.", grid: "centered" },
  { name: "Full Bleed", desc: "Edge-to-edge content with internal padding. Used for data tables and analytics.", grid: "bleed" },
  { name: "Split Panel", desc: "Two resizable panels side by side. Used for master-detail views.", grid: "split" },
];

function ColumnDemo({ cols, label }: { cols: number; label: string }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground mb-2">{label} — {cols} columns</p>
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {Array.from({ length: cols }).map((_, i) => (
          <div key={i} className="bg-secondary/20 rounded text-center py-2">
            <span className="text-[10px] font-mono text-secondary">{i + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SpanDemo() {
  const spans = [
    { cols: 12, label: "Full width (12/12)" },
    { cols: 8, label: "Two-thirds (8/12)", offset: 0 },
    { cols: 6, label: "Half (6/12)" },
    { cols: 4, label: "One-third (4/12)" },
    { cols: 3, label: "Quarter (3/12)" },
  ];
  return (
    <div className="space-y-2">
      {spans.map((s) => (
        <div key={s.cols} className="grid grid-cols-12 gap-1">
          {Array.from({ length: s.cols }).map((_, i) => (
            <div key={i} className="bg-secondary/30 rounded py-2" />
          ))}
          {Array.from({ length: 12 - s.cols }).map((_, i) => (
            <div key={i} className="bg-muted rounded py-2" />
          ))}
          <span className="col-span-12 text-[10px] text-muted-foreground">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function LayoutGridPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Layout & Grid</h1>
      <p className="rrds-page-subtitle">
        Responsive grid system, breakpoints, and container guidelines for consistent layouts across all RRDS products.
      </p>

      {/* Grid System */}
      <h2 className="text-lg font-semibold mt-8 mb-4">12-Column Grid</h2>
      <p className="text-sm text-muted-foreground mb-4">
        RRDS uses a 12-column grid with an 8px base unit. Gutters are 16px (gap-4) by default, scaling to 24px on larger screens.
      </p>

      <div className="rrds-card space-y-6">
        <ColumnDemo cols={12} label="Desktop / Laptop" />
        <ColumnDemo cols={8} label="Tablet" />
        <ColumnDemo cols={4} label="Mobile" />
      </div>

      {/* Column Spans */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Column Spans</h2>
      <p className="text-sm text-muted-foreground mb-4">
        Common span patterns for content regions. Blue = active span, gray = available space.
      </p>
      <div className="rrds-card">
        <SpanDemo />
      </div>

      {/* Responsive Breakpoints */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Responsive Breakpoints</h2>
      <div className="rrds-card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/40">
              <th className="text-left p-3 font-medium">Device</th>
              <th className="text-left p-3 font-medium">Token</th>
              <th className="text-left p-3 font-medium">Min Width</th>
              <th className="text-left p-3 font-medium">Columns</th>
              <th className="text-left p-3 font-medium">Preview</th>
            </tr>
          </thead>
          <tbody>
            {breakpoints.map((bp) => (
              <tr key={bp.name} className="border-b last:border-0">
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <bp.icon className="h-4 w-4 text-secondary" />
                    <span>{bp.label}</span>
                  </div>
                </td>
                <td className="p-3 font-mono text-xs text-secondary">{bp.name}</td>
                <td className="p-3">{bp.min}</td>
                <td className="p-3">{bp.columns}</td>
                <td className="p-3">
                  <div className="flex gap-px">
                    {Array.from({ length: bp.columns }).map((_, i) => (
                      <div key={i} className="h-4 bg-secondary/30 rounded-sm flex-1 min-w-[3px]" />
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Live Breakpoint Indicator */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Live Breakpoint</h2>
      <p className="text-sm text-muted-foreground mb-4">Resize your browser to see the active breakpoint.</p>
      <div className="rrds-card">
        <div className="flex flex-wrap gap-2">
          <span className="px-3 py-1.5 rounded-md text-xs font-medium bg-secondary text-secondary-foreground sm:bg-muted sm:text-muted-foreground">
            Base (&lt;640px)
          </span>
          <span className="px-3 py-1.5 rounded-md text-xs font-medium bg-muted text-muted-foreground sm:bg-secondary sm:text-secondary-foreground md:bg-muted md:text-muted-foreground">
            sm (640px)
          </span>
          <span className="px-3 py-1.5 rounded-md text-xs font-medium bg-muted text-muted-foreground md:bg-secondary md:text-secondary-foreground lg:bg-muted lg:text-muted-foreground">
            md (768px)
          </span>
          <span className="px-3 py-1.5 rounded-md text-xs font-medium bg-muted text-muted-foreground lg:bg-secondary lg:text-secondary-foreground xl:bg-muted xl:text-muted-foreground">
            lg (1024px)
          </span>
          <span className="px-3 py-1.5 rounded-md text-xs font-medium bg-muted text-muted-foreground xl:bg-secondary xl:text-secondary-foreground 2xl:bg-muted 2xl:text-muted-foreground">
            xl (1280px)
          </span>
          <span className="px-3 py-1.5 rounded-md text-xs font-medium bg-muted text-muted-foreground 2xl:bg-secondary 2xl:text-secondary-foreground">
            2xl (1400px)
          </span>
        </div>
      </div>

      {/* Container Guidelines */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Container Guidelines</h2>
      <div className="rrds-card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/40">
              <th className="text-left p-3 font-medium">Breakpoint</th>
              <th className="text-left p-3 font-medium">Max Width</th>
              <th className="text-left p-3 font-medium">Padding</th>
            </tr>
          </thead>
          <tbody>
            {containers.map((c) => (
              <tr key={c.breakpoint} className="border-b last:border-0">
                <td className="p-3 font-mono text-xs text-secondary">{c.breakpoint}</td>
                <td className="p-3">{c.maxWidth}</td>
                <td className="p-3">{c.padding}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Layout Patterns */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Layout Patterns</h2>
      <p className="text-sm text-muted-foreground mb-4">Standard layout compositions used across RRDS products.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        {layoutPatterns.map((lp) => (
          <div key={lp.name} className="rrds-card">
            <div className="border rounded-md p-3 mb-3 bg-muted/30 h-24 flex gap-2">
              {lp.grid === "sidebar" && (
                <>
                  <div className="w-12 bg-primary/20 rounded" />
                  <div className="flex-1 bg-secondary/10 rounded" />
                </>
              )}
              {lp.grid === "centered" && (
                <div className="mx-auto w-2/3 bg-secondary/10 rounded" />
              )}
              {lp.grid === "bleed" && (
                <div className="w-full bg-secondary/10 rounded" />
              )}
              {lp.grid === "split" && (
                <>
                  <div className="flex-1 bg-secondary/10 rounded" />
                  <div className="w-px bg-border" />
                  <div className="flex-1 bg-secondary/10 rounded" />
                </>
              )}
            </div>
            <h3 className="text-sm font-semibold">{lp.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">{lp.desc}</p>
          </div>
        ))}
      </div>

      {/* Do's and Don'ts */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Do's and Don'ts</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rrds-card border-l-4 border-l-success">
          <h3 className="text-sm font-semibold text-success mb-2">✓ Do</h3>
          <ul className="text-sm text-muted-foreground space-y-1.5">
            <li>Use the 12-column grid for all page layouts</li>
            <li>Design mobile-first, enhance for larger screens</li>
            <li>Use consistent gutters (16px default, 24px on lg+)</li>
            <li>Test layouts at every breakpoint</li>
            <li>Use <code className="text-xs bg-muted px-1 rounded">max-w-*</code> to constrain content width</li>
          </ul>
        </div>
        <div className="rrds-card border-l-4 border-l-destructive">
          <h3 className="text-sm font-semibold text-destructive mb-2">✗ Don't</h3>
          <ul className="text-sm text-muted-foreground space-y-1.5">
            <li>Use fixed pixel widths for content areas</li>
            <li>Nest grids more than 2 levels deep</li>
            <li>Mix grid systems (stick to 12-column)</li>
            <li>Ignore content reflow at breakpoint boundaries</li>
            <li>Let content lines exceed 80 characters for readability</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
