export default function SpacingPage() {
  const spacingScale = [
    { name: "4xs", value: "2px", tw: "0.5" },
    { name: "3xs", value: "4px", tw: "1" },
    { name: "2xs", value: "8px", tw: "2" },
    { name: "xs", value: "12px", tw: "3" },
    { name: "sm", value: "16px", tw: "4" },
    { name: "md", value: "24px", tw: "6" },
    { name: "lg", value: "32px", tw: "8" },
    { name: "xl", value: "48px", tw: "12" },
    { name: "2xl", value: "64px", tw: "16" },
    { name: "3xl", value: "96px", tw: "24" },
  ];

  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Spacing & Layout</h1>
      <p className="rrds-page-subtitle">
        RRDS uses an 8px base grid system for consistent spacing across all components and layouts.
      </p>

      <h2 className="text-lg font-semibold mb-4">Spacing Scale</h2>
      <div className="rrds-card space-y-3">
        {spacingScale.map((s) => (
          <div key={s.name} className="flex items-center gap-4">
            <span className="w-12 text-xs font-mono text-muted-foreground">{s.name}</span>
            <span className="w-12 text-xs text-muted-foreground">{s.value}</span>
            <div className="flex-1 flex items-center">
              <div
                className="h-3 bg-secondary rounded-sm"
                style={{ width: s.value }}
              />
            </div>
            <code className="text-xs font-mono text-muted-foreground">p-{s.tw}</code>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold mb-4 mt-10">Border Radius</h2>
      <div className="grid sm:grid-cols-4 gap-4">
        {[
          { name: "None", value: "0px", tw: "rounded-none" },
          { name: "Small", value: "2px", tw: "rounded-sm" },
          { name: "Default", value: "6px", tw: "rounded-md" },
          { name: "Large", value: "8px", tw: "rounded-lg" },
          { name: "Full", value: "9999px", tw: "rounded-full" },
        ].map((r) => (
          <div key={r.name} className="rrds-card text-center">
            <div
              className={`w-16 h-16 bg-secondary mx-auto mb-3 ${r.tw}`}
            />
            <p className="text-sm font-medium">{r.name}</p>
            <p className="text-xs text-muted-foreground">{r.value}</p>
          </div>
        ))}
      </div>

      <h2 className="text-lg font-semibold mb-4 mt-10">Elevation / Shadows</h2>
      <div className="grid sm:grid-cols-4 gap-4">
        {[
          { name: "None", cls: "shadow-none" },
          { name: "Small", cls: "shadow-sm" },
          { name: "Default", cls: "shadow" },
          { name: "Medium", cls: "shadow-md" },
          { name: "Large", cls: "shadow-lg" },
        ].map((s) => (
          <div key={s.name} className={`rrds-card text-center ${s.cls}`}>
            <p className="text-sm font-medium">{s.name}</p>
            <code className="text-xs text-muted-foreground font-mono">{s.cls}</code>
          </div>
        ))}
      </div>
    </div>
  );
}
