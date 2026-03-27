import { Badge } from "@/components/ui/badge";

export default function BrandPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Brand Usage & Dark Mode</h1>
      <p className="rrds-page-subtitle">Logo usage, brand colors, dark mode strategy, and visual identity rules.</p>

      <Section title="Brand Identity">
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <p className="text-xs text-muted-foreground font-medium mb-2">Primary Logo</p>
            <div className="border rounded-lg p-8 bg-primary flex items-center justify-center">
              <span className="text-2xl font-bold text-primary-foreground tracking-wide">REGAL REXNORD</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">White logo on primary navy. Minimum clear space = 1× logo height on all sides.</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-medium mb-2">Monogram</p>
            <div className="border rounded-lg p-8 bg-card flex items-center justify-center">
              <span className="text-3xl font-bold text-primary tracking-tight">RR</span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Used in compact spaces: sidebar, favicons, loading screens.</p>
          </div>
        </div>
      </Section>

      <Section title="Brand Colors">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { name: "Navy (Primary)", var: "--primary", swatch: "bg-primary" },
            { name: "Steel Blue (Secondary)", var: "--secondary", swatch: "bg-secondary" },
            { name: "Success Green", var: "--success", swatch: "bg-success" },
            { name: "Warning Amber", var: "--warning", swatch: "bg-warning" },
            { name: "Error Red", var: "--destructive", swatch: "bg-destructive" },
            { name: "Background", var: "--background", swatch: "bg-background border" },
            { name: "Muted", var: "--muted", swatch: "bg-muted" },
            { name: "Card", var: "--card", swatch: "bg-card border" },
          ].map((c) => (
            <div key={c.name} className="space-y-1.5">
              <div className={`h-16 rounded-md ${c.swatch}`} />
              <p className="text-xs font-medium">{c.name}</p>
              <code className="text-[10px] text-muted-foreground font-mono">{c.var}</code>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Logo Usage Rules">
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div className="bg-success/5 border border-success/20 rounded-lg p-4">
            <p className="text-xs font-semibold text-success mb-2">✓ Do</p>
            <ul className="space-y-1.5">
              <li>✓ Use the logo on approved brand colors only</li>
              <li>✓ Maintain minimum clear space</li>
              <li>✓ Use the monogram in space-constrained contexts</li>
              <li>✓ Link the logo to the home page</li>
            </ul>
          </div>
          <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4">
            <p className="text-xs font-semibold text-destructive mb-2">✗ Don't</p>
            <ul className="space-y-1.5">
              <li>✗ Stretch, rotate, or distort the logo</li>
              <li>✗ Change the logo colors</li>
              <li>✗ Place the logo on busy backgrounds</li>
              <li>✗ Use the logo smaller than 24px height</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section title="Dark Mode Strategy">
        <div className="space-y-4">
          <div className="bg-muted/30 rounded-lg p-4 border-l-4 border-primary">
            <p className="text-sm font-semibold">Decision: Dark mode is deferred to v2.0</p>
            <p className="text-xs text-muted-foreground mt-1">
              The current design system is optimized for light mode. All semantic tokens (--background, --foreground, --primary, etc.)
              are structured to support dark mode via HSL values in <code className="bg-muted px-1 rounded">.dark</code> class toggle.
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="font-medium">Preparation for dark mode:</p>
            <ul className="space-y-1.5 text-muted-foreground">
              <li>• All colors use HSL via CSS custom properties — ready for dark overrides</li>
              <li>• No hardcoded colors in components (enforced by design tokens)</li>
              <li>• Semantic naming (--background, --foreground) ensures automatic adaptation</li>
              <li>• Elevation model uses opacity-based shadows that work in both modes</li>
              <li>• When implemented: use <code className="bg-muted px-1 rounded">next-themes</code> ThemeProvider with system preference detection</li>
            </ul>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <p className="text-xs font-medium mb-2">Light Mode (Current)</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2"><div className="w-6 h-6 rounded bg-background border" /><span className="text-xs">Background: white</span></div>
                <div className="flex items-center gap-2"><div className="w-6 h-6 rounded bg-foreground" /><span className="text-xs">Foreground: dark navy</span></div>
                <div className="flex items-center gap-2"><div className="w-6 h-6 rounded bg-card border" /><span className="text-xs">Card: white</span></div>
              </div>
            </div>
            <div className="border rounded-lg p-4 bg-[hsl(222,47%,11%)]">
              <p className="text-xs font-medium mb-2 text-white/80">Dark Mode (Planned)</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2"><div className="w-6 h-6 rounded bg-[hsl(222,47%,11%)] border border-white/20" /><span className="text-xs text-white/70">Background: dark navy</span></div>
                <div className="flex items-center gap-2"><div className="w-6 h-6 rounded bg-[hsl(210,40%,96%)]" /><span className="text-xs text-white/70">Foreground: light gray</span></div>
                <div className="flex items-center gap-2"><div className="w-6 h-6 rounded bg-[hsl(222,47%,15%)] border border-white/10" /><span className="text-xs text-white/70">Card: slightly lighter</span></div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Icon Library Guidance">
        <div className="space-y-3 text-sm">
          <p><strong>Library:</strong> <code className="bg-muted px-1.5 rounded text-xs">lucide-react</code> — consistent stroke-based icons, MIT licensed.</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <p className="font-medium mb-1">Sizing Standards</p>
              <ul className="text-muted-foreground space-y-1">
                <li>• Inline with text: <code className="bg-muted px-1 rounded text-xs">h-4 w-4</code> (16px)</li>
                <li>• Buttons: <code className="bg-muted px-1 rounded text-xs">h-4 w-4</code> with 8px gap</li>
                <li>• Empty states: <code className="bg-muted px-1 rounded text-xs">h-10 w-10</code> (40px)</li>
                <li>• Feature icons: <code className="bg-muted px-1 rounded text-xs">h-5 w-5</code> (20px)</li>
              </ul>
            </div>
            <div>
              <p className="font-medium mb-1">Color Rules</p>
              <ul className="text-muted-foreground space-y-1">
                <li>• Default: <code className="bg-muted px-1 rounded text-xs">text-muted-foreground</code></li>
                <li>• Active/Primary: <code className="bg-muted px-1 rounded text-xs">text-primary</code></li>
                <li>• Status: match the status color token</li>
                <li>• Always use <code className="bg-muted px-1 rounded text-xs">shrink-0</code> in flex layouts</li>
              </ul>
            </div>
          </div>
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
