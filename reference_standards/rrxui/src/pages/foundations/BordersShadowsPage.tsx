const radii = [
  { token: "--radius-none", value: "0px", css: "rounded-none" },
  { token: "--radius-sm", value: "2px", css: "rounded-sm" },
  { token: "--radius", value: "6px", css: "rounded-md" },
  { token: "--radius-lg", value: "8px", css: "rounded-lg" },
  { token: "--radius-xl", value: "12px", css: "rounded-xl" },
  { token: "--radius-2xl", value: "16px", css: "rounded-2xl" },
  { token: "--radius-full", value: "9999px", css: "rounded-full" },
];

const shadows = [
  { name: "None", token: "shadow-none", css: "none", usage: "Flat elements, inline content" },
  { name: "XS", token: "shadow-xs", css: "0 1px 2px rgba(0,0,0,0.05)", usage: "Subtle lift for cards in dense layouts" },
  { name: "SM", token: "shadow-sm", css: "0 1px 3px rgba(0,0,0,0.1)", usage: "Default cards, inputs on focus" },
  { name: "MD", token: "shadow-md", css: "0 4px 6px -1px rgba(0,0,0,0.1)", usage: "Dropdowns, popovers" },
  { name: "LG", token: "shadow-lg", css: "0 10px 15px -3px rgba(0,0,0,0.1)", usage: "Modals, drawers" },
  { name: "XL", token: "shadow-xl", css: "0 20px 25px -5px rgba(0,0,0,0.1)", usage: "Floating panels, command palette" },
  { name: "2XL", token: "shadow-2xl", css: "0 25px 50px -12px rgba(0,0,0,0.25)", usage: "Elevated overlays, onboarding" },
];

const borders = [
  { name: "Default", width: "1px", color: "border", usage: "Cards, inputs, dividers" },
  { name: "Subtle", width: "1px", color: "border/50", usage: "Nested separators, light dividers" },
  { name: "Strong", width: "2px", color: "border", usage: "Active tabs, selected items" },
  { name: "Accent", width: "2px", color: "secondary", usage: "Highlighted cards, focus indicators" },
  { name: "Success", width: "2px", color: "success", usage: "Positive status indicators" },
  { name: "Destructive", width: "2px", color: "destructive", usage: "Error states, warnings" },
];

const elevationLevels = [
  { level: 0, name: "Ground", shadow: "none", usage: "Page background, inline elements", bg: "bg-background" },
  { level: 1, name: "Raised", shadow: "shadow-sm", usage: "Cards, sections", bg: "bg-card" },
  { level: 2, name: "Floating", shadow: "shadow-md", usage: "Dropdowns, tooltips, popovers", bg: "bg-popover" },
  { level: 3, name: "Overlay", shadow: "shadow-lg", usage: "Modals, drawers, sheets", bg: "bg-popover" },
  { level: 4, name: "Supreme", shadow: "shadow-xl", usage: "Command palette, onboarding", bg: "bg-popover" },
];

export default function BordersShadowsPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Borders, Radius & Shadows</h1>
      <p className="rrds-page-subtitle">
        Elevation and containment tokens that create visual hierarchy and depth across RRDS interfaces.
      </p>

      {/* Border Radius */}
      <h2 className="text-lg font-semibold mt-8 mb-4">Border Radius</h2>
      <p className="text-sm text-muted-foreground mb-4">
        RRDS uses a conservative radius scale. Enterprise UIs default to <code className="text-xs bg-muted px-1 rounded">rounded-md</code> (6px).
      </p>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-4">
        {radii.map((r) => (
          <div key={r.token} className="flex flex-col items-center gap-2">
            <div
              className="w-16 h-16 bg-secondary"
              style={{ borderRadius: r.value }}
            />
            <span className="text-xs font-mono text-secondary">{r.css}</span>
            <span className="text-[10px] text-muted-foreground">{r.value}</span>
          </div>
        ))}
      </div>

      {/* Shadows / Elevation */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Shadow Scale</h2>
      <p className="text-sm text-muted-foreground mb-4">
        Shadows communicate elevation. Higher elevation = more shadow = more visual prominence.
      </p>
      <div className="rrds-card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/40">
              <th className="text-left p-3 font-medium">Name</th>
              <th className="text-left p-3 font-medium">Token</th>
              <th className="text-left p-3 font-medium">Preview</th>
              <th className="text-left p-3 font-medium">Usage</th>
            </tr>
          </thead>
          <tbody>
            {shadows.map((s) => (
              <tr key={s.name} className="border-b last:border-0">
                <td className="p-3 font-medium">{s.name}</td>
                <td className="p-3 font-mono text-xs text-secondary">{s.token}</td>
                <td className="p-3">
                  <div
                    className="w-20 h-10 bg-card rounded-md border"
                    style={{ boxShadow: s.css }}
                  />
                </td>
                <td className="p-3 text-muted-foreground">{s.usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Elevation Model */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Elevation Model</h2>
      <p className="text-sm text-muted-foreground mb-4">
        A layered elevation system ensures consistent depth across all products.
      </p>
      <div className="flex flex-col gap-4">
        {elevationLevels.map((e) => (
          <div key={e.level} className={`${e.bg} ${e.shadow} rounded-lg p-4 border flex items-center gap-4`}>
            <div className="w-10 h-10 rounded-md bg-secondary/20 flex items-center justify-center text-sm font-bold text-secondary">
              {e.level}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold">{e.name}</p>
              <p className="text-xs text-muted-foreground">{e.usage}</p>
            </div>
            <code className="text-xs font-mono text-muted-foreground">{e.shadow}</code>
          </div>
        ))}
      </div>

      {/* Border Styles */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Border Styles</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {borders.map((b) => (
          <div
            key={b.name}
            className="rrds-card"
            style={{ borderLeftWidth: b.width }}
          >
            <h3 className="text-sm font-semibold mb-1">{b.name}</h3>
            <p className="text-xs text-muted-foreground mb-2">{b.usage}</p>
            <code className="text-[10px] font-mono text-secondary">{b.width} / {b.color}</code>
          </div>
        ))}
      </div>

      {/* Do's and Don'ts */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Do's and Don'ts</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rrds-card border-l-4 border-l-success">
          <h3 className="text-sm font-semibold text-success mb-2">✓ Do</h3>
          <ul className="text-sm text-muted-foreground space-y-1.5">
            <li>Use elevation consistently (ground → raised → floating → overlay)</li>
            <li>Prefer borders over shadows for dense data UIs</li>
            <li>Use <code className="text-xs bg-muted px-1 rounded">rounded-md</code> as the default radius</li>
            <li>Match shadow intensity to the component's importance</li>
          </ul>
        </div>
        <div className="rrds-card border-l-4 border-l-destructive">
          <h3 className="text-sm font-semibold text-destructive mb-2">✗ Don't</h3>
          <ul className="text-sm text-muted-foreground space-y-1.5">
            <li>Mix radius values inconsistently within a view</li>
            <li>Use heavy shadows on flat/dense layouts (tables, lists)</li>
            <li>Apply <code className="text-xs bg-muted px-1 rounded">rounded-full</code> to rectangular containers</li>
            <li>Stack multiple shadows on a single element</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
