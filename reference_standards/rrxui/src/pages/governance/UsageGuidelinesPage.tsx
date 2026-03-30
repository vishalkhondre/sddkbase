import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle } from "lucide-react";

const guidelines = [
  {
    component: "Button",
    whenToUse: "Primary actions, form submissions, navigation triggers, confirmations.",
    whenNotToUse: "Navigating to another page (use Link). Toggling state (use Switch/Toggle).",
    dos: ["Use verb-first labels: 'Save Changes', 'Delete Item'", "One primary button per view", "Use loading state for async actions", "Destructive actions get destructive variant"],
    donts: ["Don't use generic labels: 'Click Here', 'Submit'", "Don't stack more than 3 buttons inline", "Don't use disabled without explanation", "Don't make buttons look like links"],
  },
  {
    component: "Modal / Dialog",
    whenToUse: "Confirmations, critical decisions, focused forms, detail previews.",
    whenNotToUse: "Displaying large amounts of data (use Drawer or page). Notifications (use Toast).",
    dos: ["Include a clear title and close button", "Trap focus inside the modal", "Primary action on the right", "Destructive confirmations require typing or extra step"],
    donts: ["Don't nest modals", "Don't auto-open modals on page load", "Don't use for simple messages (use Toast)", "Don't exceed 560px width"],
  },
  {
    component: "Toast / Alert",
    whenToUse: "Success confirmations, non-blocking errors, info messages.",
    whenNotToUse: "Critical errors that block workflow (use inline Alert). Actions that need user input (use Modal).",
    dos: ["Auto-dismiss after 5 seconds", "Include a dismiss button", "Success toasts are brief: 'Saved!'", "Error toasts include a retry action"],
    donts: ["Don't stack more than 3 toasts", "Don't use for validation errors (use inline)", "Don't show toasts for expected behavior", "Don't use red toast for warnings (use yellow)"],
  },
  {
    component: "Data Table",
    whenToUse: "Comparing multiple records, sortable/filterable datasets, bulk operations.",
    whenNotToUse: "Fewer than 5 items (use List). Single record detail (use Description List). Mobile-primary views.",
    dos: ["Include column sorting", "Add search/filter above the table", "Paginate at 25-50 rows", "Highlight selected rows"],
    donts: ["Don't show more than 8 columns on desktop", "Don't use for layout (use CSS Grid)", "Don't hide critical columns on mobile", "Don't disable horizontal scroll on complex tables"],
  },
  {
    component: "Form Inputs",
    whenToUse: "Data entry, search, filtering, settings.",
    whenNotToUse: "Display-only data (use read-only or Description List).",
    dos: ["Always pair with a visible label", "Show helper text for complex fields", "Validate on blur, not on every keystroke", "Use placeholder as hint, not as label"],
    donts: ["Don't use placeholder as the only label", "Don't disable without context", "Don't rely on color alone for error state", "Don't auto-focus multiple fields"],
  },
  {
    component: "Badge / Chip",
    whenToUse: "Status indicators, category tags, count labels, filter chips.",
    whenNotToUse: "Interactive selections (use Toggle Group). Long text (use inline text).",
    dos: ["Keep labels to 1-2 words", "Use consistent color coding across the app", "Pair with an icon for status badges", "Removable chips get an × button"],
    donts: ["Don't use as a button", "Don't use more than 4 variants in one view", "Don't put badges inside badges", "Don't use for navigation"],
  },
];

export default function UsageGuidelinesPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Usage Guidelines</h1>
      <p className="rrds-page-subtitle">When to use, when not to use, dos and don'ts for each major component.</p>

      {guidelines.map((g) => (
        <div key={g.component} className="mb-8">
          <h2 className="text-lg font-semibold mb-4">{g.component}</h2>
          <div className="rrds-card space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-success flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> When to use</p>
                <p className="text-sm text-muted-foreground">{g.whenToUse}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold text-destructive flex items-center gap-1"><XCircle className="h-3.5 w-3.5" /> When NOT to use</p>
                <p className="text-sm text-muted-foreground">{g.whenNotToUse}</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-success/5 border border-success/20 rounded-lg p-4">
                <p className="text-xs font-semibold text-success mb-2">✓ Do</p>
                <ul className="space-y-1.5">
                  {g.dos.map((d) => (
                    <li key={d} className="text-sm flex gap-2"><span className="text-success shrink-0">✓</span>{d}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4">
                <p className="text-xs font-semibold text-destructive mb-2">✗ Don't</p>
                <ul className="space-y-1.5">
                  {g.donts.map((d) => (
                    <li key={d} className="text-sm flex gap-2"><span className="text-destructive shrink-0">✗</span>{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
