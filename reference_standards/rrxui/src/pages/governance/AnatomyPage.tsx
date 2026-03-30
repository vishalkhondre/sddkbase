export default function AnatomyPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Component Anatomy</h1>
      <p className="rrds-page-subtitle">How every component is structured — from container to content to interaction zones.</p>

      <Section title="Anatomy Model">
        <p className="text-sm text-muted-foreground mb-4">Every RRDS component follows a consistent layered anatomy:</p>
        <div className="border rounded-lg p-6 bg-muted/20 space-y-4">
          {[
            { layer: "1. Container", desc: "The outermost wrapper — defines boundaries, border-radius, padding, and elevation.", color: "border-primary bg-primary/5" },
            { layer: "2. Header / Label", desc: "Top section with title, icon, or leading content. Sets context for the user.", color: "border-secondary bg-secondary/5" },
            { layer: "3. Content Area", desc: "The primary content zone — text, inputs, data, or media. This is the main interaction surface.", color: "border-foreground/30 bg-foreground/5" },
            { layer: "4. Footer / Actions", desc: "Bottom section for buttons, links, metadata, or status indicators.", color: "border-success bg-success/5" },
            { layer: "5. Interactive Zones", desc: "Clickable areas, hover targets, focus rings, and drag handles. Must meet 44×44px minimum touch targets.", color: "border-warning bg-warning/5" },
          ].map((l) => (
            <div key={l.layer} className={`border-2 border-dashed rounded-md p-4 ${l.color}`}>
              <p className="text-sm font-semibold">{l.layer}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{l.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Example: Button Anatomy">
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="border rounded-lg p-6 bg-muted/10">
            <p className="text-xs text-muted-foreground font-medium mb-3">Visual Breakdown</p>
            <div className="flex items-center gap-3">
              <div className="border-2 border-dashed border-primary/40 rounded-md p-1">
                <div className="bg-primary text-primary-foreground px-4 py-2 rounded-md flex items-center gap-2 text-sm font-medium">
                  <div className="w-4 h-4 border border-primary-foreground/40 rounded-sm flex items-center justify-center text-[8px]">↗</div>
                  <span>Button Label</span>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex gap-3 items-start">
              <span className="text-xs bg-primary/10 text-primary font-mono px-2 py-0.5 rounded shrink-0">Container</span>
              <span className="text-muted-foreground">padding: 8px 16px · border-radius: 6px · min-height: 36px</span>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-xs bg-secondary/10 text-secondary font-mono px-2 py-0.5 rounded shrink-0">Icon</span>
              <span className="text-muted-foreground">16×16px · left-aligned · 8px gap from label</span>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-xs bg-foreground/10 font-mono px-2 py-0.5 rounded shrink-0">Label</span>
              <span className="text-muted-foreground">font-medium · text-sm (14px) · single line</span>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-xs bg-warning/10 text-warning font-mono px-2 py-0.5 rounded shrink-0">Focus Ring</span>
              <span className="text-muted-foreground">2px ring · offset 2px · primary color · visible on :focus-visible</span>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Example: Card Anatomy">
        <div className="border-2 border-dashed border-muted-foreground/20 rounded-lg overflow-hidden max-w-md">
          <div className="border-b border-dashed border-muted-foreground/20 bg-muted/20 px-4 py-3">
            <p className="text-[10px] text-muted-foreground font-mono">HEADER — title + actions</p>
            <p className="text-sm font-semibold mt-1">Card Title</p>
          </div>
          <div className="border-b border-dashed border-muted-foreground/20 px-4 py-6">
            <p className="text-[10px] text-muted-foreground font-mono">CONTENT AREA — primary information</p>
            <p className="text-sm text-muted-foreground mt-1">Main body content, data, or form fields go here.</p>
          </div>
          <div className="bg-muted/20 px-4 py-3">
            <p className="text-[10px] text-muted-foreground font-mono">FOOTER — actions, metadata, status</p>
            <div className="flex gap-2 mt-1">
              <div className="h-7 px-3 bg-primary/20 text-primary text-xs font-medium rounded flex items-center">Primary</div>
              <div className="h-7 px-3 bg-muted text-muted-foreground text-xs rounded flex items-center">Secondary</div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Example: Input Anatomy">
        <div className="max-w-sm space-y-1">
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-mono text-secondary bg-secondary/10 px-1.5 rounded">LABEL</span>
            <p className="text-sm font-medium">Email Address</p>
            <span className="text-destructive text-sm">*</span>
          </div>
          <div className="border-2 border-dashed border-muted-foreground/30 rounded-md px-3 py-2 flex items-center gap-2">
            <span className="text-[10px] font-mono text-muted-foreground">ICON</span>
            <span className="text-sm text-muted-foreground flex-1">placeholder text</span>
            <span className="text-[10px] font-mono text-muted-foreground">TRAILING</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-mono text-success bg-success/10 px-1.5 rounded">HELPER</span>
            <p className="text-xs text-muted-foreground">We'll never share your email.</p>
          </div>
        </div>
      </Section>

      <Section title="Spacing Rules">
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          {[
            { rule: "Internal padding", value: "16px (default) · 12px (compact) · 24px (spacious)" },
            { rule: "Icon-to-label gap", value: "8px" },
            { rule: "Section spacing", value: "24px between sections" },
            { rule: "Group spacing", value: "16px between related items" },
            { rule: "Touch target", value: "Minimum 44×44px for all interactive elements" },
            { rule: "Focus ring", value: "2px ring, 2px offset, primary color" },
          ].map((r) => (
            <div key={r.rule} className="border-b pb-2">
              <dt className="text-xs text-muted-foreground font-medium">{r.rule}</dt>
              <dd className="font-mono text-xs mt-0.5">{r.value}</dd>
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
