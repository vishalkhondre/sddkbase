import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

const wcagLevels = [
  { level: "A", desc: "Minimum — all content perceivable, operable, understandable", required: true },
  { level: "AA", desc: "Target — RRDS standard. Color contrast 4.5:1, resize to 200%, keyboard nav", required: true },
  { level: "AAA", desc: "Aspirational — enhanced contrast 7:1, sign language, extended audio", required: false },
];

const perComponent = [
  { component: "Buttons", guidance: "Visible focus ring. aria-label for icon-only buttons. aria-disabled instead of removing from DOM." },
  { component: "Inputs", guidance: "Associated <label>. aria-describedby for helper/error text. aria-invalid on error. Required fields use aria-required." },
  { component: "Modals", guidance: "Focus trap on open. Return focus on close. Escape to dismiss. aria-modal=true. Title via aria-labelledby." },
  { component: "Tables", guidance: "Use <th scope='col/row'>. Caption for context. Sortable columns announce sort direction." },
  { component: "Tabs", guidance: "role=tablist/tab/tabpanel. Arrow keys to navigate. Home/End for first/last. aria-selected on active." },
  { component: "Toasts", guidance: "role=alert or aria-live=polite. Auto-dismiss after 5s minimum. Pause on hover. Dismissible." },
  { component: "Navigation", guidance: "aria-current=page on active link. Landmark roles: <nav>, <main>, <aside>. Skip-to-main link." },
  { component: "Dropdowns", guidance: "aria-expanded on trigger. Arrow keys to navigate items. Escape to close. Focus returns to trigger." },
  { component: "Search", guidance: "role=combobox. aria-autocomplete=list. Results announced via aria-live. Clear button labeled." },
  { component: "Progress", guidance: "role=progressbar. aria-valuenow, aria-valuemin, aria-valuemax. Announce completion." },
  { component: "Stepper", guidance: "aria-current=step on active. Completed steps announced. Back/Next keyboard accessible." },
  { component: "Tree View", guidance: "role=tree/treeitem. aria-expanded on branches. Arrow keys for navigation. Enter to select." },
];

const colorContrast = [
  { pair: "Text on background", ratio: "4.5:1", status: "pass" },
  { pair: "Primary on white", ratio: "7.2:1", status: "pass" },
  { pair: "Muted text", ratio: "4.8:1", status: "pass" },
  { pair: "Success on white", ratio: "4.5:1", status: "pass" },
  { pair: "Warning on white", ratio: "3.1:1", status: "warn" },
  { pair: "Destructive on white", ratio: "5.9:1", status: "pass" },
];

export default function AccessibilityPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Accessibility Guide</h1>
      <p className="rrds-page-subtitle">WCAG 2.1 AA compliance is the baseline for every RRDS component.</p>

      <Section title="WCAG Compliance Target">
        <div className="space-y-3">
          {wcagLevels.map((w) => (
            <div key={w.level} className="flex items-start gap-3 pb-3 border-b last:border-0">
              <Badge variant={w.required ? "default" : "outline"} className="mt-0.5 shrink-0">Level {w.level}</Badge>
              <div>
                <p className="text-sm">{w.desc}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{w.required ? "Required" : "Nice to have"}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Color Contrast Audit">
        <div className="space-y-2">
          {colorContrast.map((c) => (
            <div key={c.pair} className="flex items-center justify-between py-2 border-b last:border-0">
              <span className="text-sm">{c.pair}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs">{c.ratio}</span>
                <Badge variant={c.status === "pass" ? "default" : "secondary"} className={`text-[10px] ${c.status === "pass" ? "bg-success text-success-foreground" : "bg-warning text-warning-foreground"}`}>
                  {c.status === "pass" ? "Pass" : "Review"}
                </Badge>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-3">Warning text should always be paired with an icon — never rely on color alone.</p>
      </Section>

      <Section title="Per-Component Guidance">
        <div className="space-y-3">
          {perComponent.map((c) => (
            <div key={c.component} className="flex gap-3 pb-3 border-b last:border-0">
              <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">{c.component}</p>
                <p className="text-xs text-muted-foreground">{c.guidance}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Keyboard Navigation">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 text-xs font-medium text-muted-foreground">Key</th>
                <th className="text-left py-2 text-xs font-medium text-muted-foreground">Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { key: "Tab", action: "Move focus to next interactive element" },
                { key: "Shift + Tab", action: "Move focus to previous interactive element" },
                { key: "Enter / Space", action: "Activate focused button, link, or checkbox" },
                { key: "Escape", action: "Close modal, dropdown, or popover" },
                { key: "Arrow Keys", action: "Navigate within tabs, menus, radio groups, tree views" },
                { key: "Home / End", action: "Jump to first/last item in a list or menu" },
              ].map((k) => (
                <tr key={k.key} className="border-b last:border-0">
                  <td className="py-2"><kbd className="text-xs bg-muted px-2 py-0.5 rounded font-mono">{k.key}</kbd></td>
                  <td className="py-2 text-muted-foreground">{k.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Checklist">
        <div className="space-y-2">
          {[
            "All images have alt text (decorative images use alt='')",
            "All form inputs have associated labels",
            "Color is never the sole indicator of meaning",
            "Focus order follows visual order",
            "All content is reachable via keyboard",
            "Animations respect prefers-reduced-motion",
            "Touch targets are at least 44×44px",
            "Error messages are associated via aria-describedby",
            "Dynamic content uses aria-live regions",
            "Page has a single <h1> and logical heading hierarchy",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-sm">
              <div className="w-4 h-4 border-2 rounded-sm shrink-0" />
              <span>{item}</span>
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
