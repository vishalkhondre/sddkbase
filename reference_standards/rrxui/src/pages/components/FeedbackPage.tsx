import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { AlertCircle, CheckCircle2, AlertTriangle, Info, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { CodeBlock } from "@/components/CodeBlock";

export default function FeedbackPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Feedback</h1>
      <p className="rrds-page-subtitle">Components that communicate status, progress, and system messages to users.</p>

      <Section title="Alerts">
        <div className="space-y-3">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Information</AlertTitle>
            <AlertDescription>This is a general informational message for the user.</AlertDescription>
          </Alert>
          <Alert className="border-success/40 bg-success/5">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <AlertTitle>Success</AlertTitle>
            <AlertDescription>The asset configuration has been saved successfully.</AlertDescription>
          </Alert>
          <Alert className="border-warning/40 bg-warning/5">
            <AlertTriangle className="h-4 w-4 text-warning" />
            <AlertTitle>Warning</AlertTitle>
            <AlertDescription>Sensor data is 15 minutes behind. Check connectivity.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>Failed to connect to the monitoring service. Retry in 30 seconds.</AlertDescription>
          </Alert>
        </div>
      </Section>

      <Section title="Progress Bar">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Upload progress</span>
              <span className="text-muted-foreground">75%</span>
            </div>
            <Progress value={75} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Analysis complete</span>
              <span className="text-muted-foreground">100%</span>
            </div>
            <Progress value={100} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Processing</span>
              <span className="text-muted-foreground">30%</span>
            </div>
            <Progress value={30} className="h-2" />
          </div>
        </div>
      </Section>

      <Section title="Spinner">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin text-secondary" />
            <span className="text-sm">Small</span>
          </div>
          <div className="flex items-center gap-2">
            <Loader2 className="h-6 w-6 animate-spin text-secondary" />
            <span className="text-sm">Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-secondary" />
            <span className="text-sm">Large</span>
          </div>
        </div>
      </Section>

      <Section title="Skeleton Loader">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
          <Skeleton className="h-32 w-full rounded-lg" />
          <div className="grid grid-cols-3 gap-3">
            <Skeleton className="h-20 rounded-lg" />
            <Skeleton className="h-20 rounded-lg" />
            <Skeleton className="h-20 rounded-lg" />
          </div>
        </div>
      </Section>

      <Section title="Inline Validation">
        <p className="text-sm text-muted-foreground mb-4">Real-time field-level validation with error and success indicators as the user types.</p>
        <InlineValidationDemo />
      </Section>

      <Section title="System States Summary">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { state: "Loading", desc: "Show skeleton or spinner during data fetch", icon: "⏳" },
            { state: "Empty", desc: "No records found — show guidance", icon: "📭" },
            { state: "Error", desc: "Failed operation — show retry option", icon: "❌" },
            { state: "Success", desc: "Action completed — show confirmation", icon: "✅" },
            { state: "Disabled", desc: "Controls unavailable — reduced opacity", icon: "🚫" },
            { state: "Read-only", desc: "Data visible but not editable", icon: "👁️" },
          ].map((s) => (
            <div key={s.state} className="p-4 border rounded-lg">
              <span className="text-lg">{s.icon}</span>
              <h4 className="font-semibold text-sm mt-1">{s.state}</h4>
              <p className="text-xs text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Code">
        <CodeBlock
          title="Feedback components usage"
          code={`import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2, Info } from "lucide-react";

// Alert
<Alert>
  <Info className="h-4 w-4" />
  <AlertTitle>Information</AlertTitle>
  <AlertDescription>Message here.</AlertDescription>
</Alert>

// Destructive alert
<Alert variant="destructive">...</Alert>

// Progress bar
<Progress value={75} className="h-2" />

// Spinner
<Loader2 className="h-6 w-6 animate-spin" />

// Skeleton loader
<Skeleton className="h-10 w-10 rounded-full" />
<Skeleton className="h-4 w-1/3" />`}
        />
      </Section>
    </div>
  );
}

/* ─── Inline Validation Demo ─── */
function InlineValidationDemo() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const mark = (field: string) => setTouched((t) => ({ ...t, [field]: true }));

  const nameErr = touched.name && name.trim().length < 2 ? "Name must be at least 2 characters" : null;
  const nameOk = touched.name && name.trim().length >= 2;
  const emailErr = touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Enter a valid email address" : null;
  const emailOk = touched.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const pwdErr = touched.password && password.length < 8 ? "Password must be at least 8 characters" : null;
  const pwdOk = touched.password && password.length >= 8;

  return (
    <div className="max-w-md space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="val-name">Full Name</Label>
        <div className="relative">
          <Input
            id="val-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => mark("name")}
            className={cn(nameErr && "border-destructive", nameOk && "border-success")}
            placeholder="John Doe"
          />
          {nameOk && <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-success" />}
          {nameErr && <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-destructive" />}
        </div>
        {nameErr && <p className="text-xs text-destructive">{nameErr}</p>}
        {nameOk && <p className="text-xs text-success">Looks good!</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="val-email">Email</Label>
        <div className="relative">
          <Input
            id="val-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => mark("email")}
            className={cn(emailErr && "border-destructive", emailOk && "border-success")}
            placeholder="you@example.com"
          />
          {emailOk && <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-success" />}
          {emailErr && <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-destructive" />}
        </div>
        {emailErr && <p className="text-xs text-destructive">{emailErr}</p>}
        {emailOk && <p className="text-xs text-success">Valid email</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="val-pwd">Password</Label>
        <div className="relative">
          <Input
            id="val-pwd"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => mark("password")}
            className={cn(pwdErr && "border-destructive", pwdOk && "border-success")}
            placeholder="Min. 8 characters"
          />
          {pwdOk && <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-success" />}
          {pwdErr && <AlertCircle className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-destructive" />}
        </div>
        {pwdErr && <p className="text-xs text-destructive">{pwdErr}</p>}
        {pwdOk && <p className="text-xs text-success">Strong enough</p>}
        {touched.password && password.length > 0 && (
          <div className="flex gap-1 mt-1">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={cn(
                "h-1 flex-1 rounded-full",
                password.length >= i * 3 ? (password.length >= 12 ? "bg-success" : password.length >= 8 ? "bg-warning" : "bg-destructive") : "bg-muted"
              )} />
            ))}
          </div>
        )}
      </div>

      <Button className="w-full" disabled={!nameOk || !emailOk || !pwdOk}>Create Account</Button>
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
