import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";

const states = [
  { name: "Default", desc: "Resting state. No user interaction. Neutral appearance.", token: "bg-background, border, text-foreground" },
  { name: "Hover", desc: "Cursor over the element. Subtle background shift or elevation increase.", token: "hover:bg-muted, hover:shadow-sm" },
  { name: "Active / Pressed", desc: "Element is being clicked or tapped. Scale down slightly or darken.", token: "active:scale-[0.98], active:bg-primary/90" },
  { name: "Focus", desc: "Keyboard focus via Tab. Visible ring for accessibility. Never suppress.", token: "focus-visible:ring-2 ring-ring ring-offset-2" },
  { name: "Disabled", desc: "Interaction blocked. Reduced opacity. cursor-not-allowed.", token: "opacity-50, pointer-events-none" },
  { name: "Loading", desc: "Async operation in progress. Show spinner, disable input, preserve layout.", token: "animate-spin, aria-busy=true" },
  { name: "Error", desc: "Validation failed or operation errored. Red border, error icon, helper text.", token: "border-destructive, text-destructive" },
  { name: "Success", desc: "Validation passed or operation succeeded. Green border, checkmark.", token: "border-success, text-success" },
  { name: "Read-only", desc: "Data visible but not editable. Dashed border, muted background.", token: "border-dashed, bg-muted/30" },
];

export default function StatesReferencePage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">States Reference</h1>
      <p className="rrds-page-subtitle">Every interactive component must support these states consistently.</p>

      <Section title="State Catalog">
        <div className="space-y-4">
          {states.map((s) => (
            <div key={s.name} className="flex flex-col sm:flex-row sm:items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
              <div className="sm:w-32 shrink-0">
                <Badge variant="outline" className="font-semibold">{s.name}</Badge>
              </div>
              <div className="flex-1">
                <p className="text-sm">{s.desc}</p>
                <code className="text-[11px] text-muted-foreground font-mono mt-1 block">{s.token}</code>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Button States (Live)">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center space-y-2">
            <Button>Default</Button>
            <p className="text-[10px] text-muted-foreground">Resting</p>
          </div>
          <div className="text-center space-y-2">
            <Button className="bg-primary/80">Hover</Button>
            <p className="text-[10px] text-muted-foreground">:hover</p>
          </div>
          <div className="text-center space-y-2">
            <Button disabled>Disabled</Button>
            <p className="text-[10px] text-muted-foreground">disabled</p>
          </div>
          <div className="text-center space-y-2">
            <Button disabled><Loader2 className="h-4 w-4 animate-spin mr-2" />Loading</Button>
            <p className="text-[10px] text-muted-foreground">loading</p>
          </div>
        </div>
      </Section>

      <Section title="Input States (Live)">
        <div className="grid sm:grid-cols-2 gap-4 max-w-lg">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground font-medium">Default</p>
            <Input placeholder="Enter value..." />
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground font-medium">Disabled</p>
            <Input placeholder="Disabled" disabled />
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground font-medium">Error</p>
            <Input className="border-destructive" defaultValue="Invalid" />
            <p className="text-xs text-destructive">This field is required</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground font-medium">Success</p>
            <Input className="border-success" defaultValue="Valid entry" />
            <p className="text-xs text-success">Looks good!</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground font-medium">Read-only</p>
            <Input className="border-dashed bg-muted/30" defaultValue="Read only value" readOnly />
          </div>
        </div>
      </Section>

      <Section title="Implementation Rules">
        <div className="space-y-3 text-sm">
          {[
            { rule: "Focus rings are mandatory", detail: "Never use outline: none without a visible alternative. Use ring-2 ring-ring ring-offset-2." },
            { rule: "Disabled ≠ hidden", detail: "Disabled elements must remain visible. Use opacity-50 and pointer-events-none." },
            { rule: "Loading must preserve layout", detail: "Replace content with spinner in-place. Never cause layout shift." },
            { rule: "Error state is additive", detail: "Add red border AND helper text AND icon. Never rely on color alone (accessibility)." },
            { rule: "Transitions on state change", detail: "Use transition-colors duration-150 for smooth state transitions." },
            { rule: "Touch targets: 44×44px minimum", detail: "Even if the visual element is smaller, the clickable area must be at least 44×44px." },
          ].map((r) => (
            <div key={r.rule} className="border-l-2 border-primary pl-3">
              <p className="font-medium">{r.rule}</p>
              <p className="text-xs text-muted-foreground">{r.detail}</p>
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
