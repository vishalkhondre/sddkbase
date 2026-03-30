import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  AlertCircle, CheckCircle2, FileX, Inbox, Loader2, RefreshCw,
  SearchX, ServerCrash, WifiOff, Lock,
} from "lucide-react";

/* ─── Loading States ─── */
function LoadingStates() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-6 items-center">
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-8 w-8 animate-spin text-secondary" />
          <span className="text-xs text-muted-foreground">Spinner</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-secondary animate-bounce" style={{ animationDelay: `${i * 150}ms` }} />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">Dots</span>
        </div>
        <div className="flex-1 max-w-xs flex flex-col gap-2">
          <Progress value={65} className="h-2" />
          <span className="text-xs text-muted-foreground">Progress bar (65%)</span>
        </div>
      </div>
      <div>
        <p className="text-xs text-muted-foreground mb-2">Skeleton loader</p>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-4 w-[200px]" />
              <Skeleton className="h-3 w-[140px]" />
            </div>
          </div>
          <Skeleton className="h-20 w-full" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-8 w-20" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Empty States ─── */
function EmptyStates() {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="border rounded-lg p-8 flex flex-col items-center text-center">
        <Inbox className="h-12 w-12 text-muted-foreground/40 mb-3" />
        <h3 className="font-semibold text-sm mb-1">No assets found</h3>
        <p className="text-xs text-muted-foreground mb-4">Create your first asset to get started with monitoring.</p>
        <Button size="sm">Create Asset</Button>
      </div>
      <div className="border rounded-lg p-8 flex flex-col items-center text-center">
        <SearchX className="h-12 w-12 text-muted-foreground/40 mb-3" />
        <h3 className="font-semibold text-sm mb-1">No results match your filters</h3>
        <p className="text-xs text-muted-foreground mb-4">Try adjusting your search or filter criteria.</p>
        <Button size="sm" variant="outline">Clear Filters</Button>
      </div>
    </div>
  );
}

/* ─── Error States ─── */
function ErrorStates() {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="border border-destructive/30 bg-destructive/5 rounded-lg p-6 flex flex-col items-center text-center">
        <ServerCrash className="h-10 w-10 text-destructive mb-3" />
        <h3 className="font-semibold text-sm mb-1">Something went wrong</h3>
        <p className="text-xs text-muted-foreground mb-4">We couldn't load the data. Please try again.</p>
        <Button size="sm" variant="outline" className="gap-1"><RefreshCw className="h-3.5 w-3.5" />Retry</Button>
      </div>
      <div className="border border-destructive/30 bg-destructive/5 rounded-lg p-6 flex flex-col items-center text-center">
        <WifiOff className="h-10 w-10 text-destructive mb-3" />
        <h3 className="font-semibold text-sm mb-1">Connection lost</h3>
        <p className="text-xs text-muted-foreground mb-4">Check your internet connection and try again.</p>
        <Button size="sm" variant="outline" className="gap-1"><RefreshCw className="h-3.5 w-3.5" />Reconnect</Button>
      </div>
    </div>
  );
}

/* ─── Success State ─── */
function SuccessState() {
  return (
    <div className="border border-success/30 bg-success/5 rounded-lg p-6 flex flex-col items-center text-center max-w-sm mx-auto">
      <CheckCircle2 className="h-10 w-10 text-success mb-3" />
      <h3 className="font-semibold text-sm mb-1">Changes saved successfully</h3>
      <p className="text-xs text-muted-foreground mb-4">Your asset configuration has been updated.</p>
      <Button size="sm" variant="outline">View Asset</Button>
    </div>
  );
}

/* ─── Disabled State ─── */
function DisabledState() {
  return (
    <div className="space-y-4 max-w-sm">
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">Asset Name</label>
        <Input value="Motor-XR200" disabled />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-muted-foreground">Status</label>
        <div><Badge variant="secondary">Locked</Badge></div>
      </div>
      <div className="flex gap-2">
        <Button disabled>Save Changes</Button>
        <Button variant="outline" disabled>Cancel</Button>
      </div>
      <p className="text-xs text-muted-foreground flex items-center gap-1">
        <Lock className="h-3 w-3" /> This record is locked by an administrator.
      </p>
    </div>
  );
}

/* ─── Read-Only State ─── */
function ReadOnlyState() {
  return (
    <div className="space-y-3 max-w-sm">
      <div className="flex items-center gap-2 mb-2">
        <Badge variant="outline" className="text-xs gap-1"><Lock className="h-3 w-3" />Read-Only</Badge>
      </div>
      <div className="space-y-1">
        <label className="text-xs text-muted-foreground">Asset Name</label>
        <p className="text-sm font-medium border-b border-dashed pb-1">Motor-XR200</p>
      </div>
      <div className="space-y-1">
        <label className="text-xs text-muted-foreground">Serial Number</label>
        <p className="text-sm font-medium border-b border-dashed pb-1">SN-20260315-042</p>
      </div>
      <div className="space-y-1">
        <label className="text-xs text-muted-foreground">Status</label>
        <div><Badge className="bg-success text-success-foreground">Active</Badge></div>
      </div>
    </div>
  );
}

/* ─── Main Page ─── */
export default function SystemStatesPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">System States</h1>
      <p className="rrds-page-subtitle">
        Standard patterns for loading, empty, error, success, disabled, and read-only states across all RRDS products.
      </p>

      <Section title="Loading" desc="Used when data is being fetched or processed. Choose the variant based on context.">
        <LoadingStates />
      </Section>

      <Section title="Empty State" desc="Shown when a list, table, or view has no content. Always include a clear CTA.">
        <EmptyStates />
      </Section>

      <Section title="Error State" desc="Displayed when data fails to load or an operation fails. Always offer a recovery action.">
        <ErrorStates />
      </Section>

      <Section title="Success State" desc="Confirms a completed action. Use inline for minor actions, full-page for significant operations.">
        <SuccessState />
      </Section>

      <Section title="Disabled State" desc="Applied to interactive elements that are unavailable. Reduce opacity and remove pointer events.">
        <DisabledState />
      </Section>

      <Section title="Read-Only State" desc="For records the user can view but not edit. Use dashed borders and muted label styles.">
        <ReadOnlyState />
      </Section>

      {/* Guidelines */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Do's and Don'ts</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rrds-card border-l-4 border-l-success">
          <h3 className="text-sm font-semibold text-success mb-2">✓ Do</h3>
          <ul className="text-sm text-muted-foreground space-y-1.5">
            <li>Always provide a recovery action on error states</li>
            <li>Use skeleton loaders for structured content</li>
            <li>Include a CTA on empty states</li>
            <li>Clearly differentiate disabled from read-only</li>
            <li>Use semantic colors (green = success, red = error)</li>
          </ul>
        </div>
        <div className="rrds-card border-l-4 border-l-destructive">
          <h3 className="text-sm font-semibold text-destructive mb-2">✗ Don't</h3>
          <ul className="text-sm text-muted-foreground space-y-1.5">
            <li>Leave users on a blank screen with no guidance</li>
            <li>Use spinner-only loading for more than 2 seconds</li>
            <li>Show technical error messages to end users</li>
            <li>Make disabled elements look clickable</li>
            <li>Hide the read-only indicator — always make it explicit</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function Section({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold mb-1">{title}</h2>
      <p className="text-sm text-muted-foreground mb-4">{desc}</p>
      <div className="rrds-card">{children}</div>
    </div>
  );
}
