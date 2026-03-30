import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle } from "lucide-react";

export default function ContentGuidelinesPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Content Guidelines</h1>
      <p className="rrds-page-subtitle">Standards for labels, helper text, error messages, and all UI copy.</p>

      <Section title="Voice & Tone">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { trait: "Clear", desc: "Use simple, direct language. Avoid jargon unless the audience is technical.", example: "\"Save changes\" not \"Persist modifications\"" },
            { trait: "Concise", desc: "Say it in fewer words. Every word must earn its place.", example: "\"Delete asset?\" not \"Are you sure you want to delete this asset?\"" },
            { trait: "Helpful", desc: "Guide the user toward success. Tell them what to do, not just what went wrong.", example: "\"Enter a valid email\" not \"Invalid input\"" },
          ].map((t) => (
            <div key={t.trait} className="border rounded-lg p-4">
              <p className="font-semibold text-sm">{t.trait}</p>
              <p className="text-xs text-muted-foreground mt-1">{t.desc}</p>
              <p className="text-xs font-mono mt-2 bg-muted/50 p-2 rounded">{t.example}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Labels">
        <DosDonts
          dos={[
            "Use sentence case: 'Asset name' not 'Asset Name'",
            "Be specific: 'Email address' not 'Input'",
            "Keep to 1-3 words when possible",
            "Use nouns for field labels, verbs for buttons",
          ]}
          donts={[
            "Don't end labels with colons",
            "Don't use ALL CAPS (except acronyms like 'ID')",
            "Don't use placeholder text as the label",
            "Don't abbreviate unless space-constrained",
          ]}
        />
      </Section>

      <Section title="Helper Text">
        <DosDonts
          dos={[
            "Provide format hints: 'MM/DD/YYYY'",
            "Explain constraints: 'Max 500 characters'",
            "Show examples: 'e.g., john@company.com'",
            "Place below the input field, not above",
          ]}
          donts={[
            "Don't repeat the label as helper text",
            "Don't use helper text for validation errors",
            "Don't exceed one line",
            "Don't use it for every field — only when needed",
          ]}
        />
      </Section>

      <Section title="Error Messages">
        <div className="space-y-4">
          <DosDonts
            dos={[
              "Tell the user what's wrong AND how to fix it",
              "Use specific messages: 'Email must include @'",
              "Place directly below the field",
              "Use red text + icon (never color alone)",
            ]}
            donts={[
              "Don't use generic messages: 'Invalid input'",
              "Don't blame the user: 'You entered wrong data'",
              "Don't use technical language: 'Regex mismatch'",
              "Don't show all errors at once — validate on blur",
            ]}
          />
          <div className="bg-muted/30 rounded-lg p-4">
            <p className="text-xs font-semibold text-muted-foreground mb-2">Error Message Template</p>
            <code className="text-sm font-mono">[Field name] + [what's wrong] + [how to fix]</code>
            <div className="mt-2 space-y-1 text-sm text-muted-foreground">
              <p>✓ "Email address must include @. Example: name@company.com"</p>
              <p>✓ "Password must be at least 8 characters"</p>
              <p>✓ "File size exceeds 10MB. Choose a smaller file."</p>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Button Labels">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-semibold text-success mb-2">✓ Use verb-first action labels</p>
            <div className="space-y-1.5">
              {["Save Changes", "Delete Asset", "Export Report", "Create User", "Confirm Action"].map((l) => (
                <Badge key={l} variant="outline" className="mr-1">{l}</Badge>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-destructive mb-2">✗ Avoid generic or vague labels</p>
            <div className="space-y-1.5">
              {["Submit", "OK", "Click Here", "Yes", "Cancel"].map((l) => (
                <Badge key={l} variant="outline" className="mr-1 line-through opacity-60">{l}</Badge>
              ))}
            </div>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-3">Exception: "Cancel" is acceptable as a secondary action paired with a specific primary action.</p>
      </Section>

      <Section title="Naming Conventions">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 text-xs font-medium text-muted-foreground">Element</th>
                <th className="text-left py-2 text-xs font-medium text-muted-foreground">Convention</th>
                <th className="text-left py-2 text-xs font-medium text-muted-foreground">Example</th>
              </tr>
            </thead>
            <tbody>
              {[
                { el: "Component files", convention: "PascalCase", example: "ButtonGroup.tsx" },
                { el: "CSS classes", convention: "kebab-case (BEM-inspired)", example: "rrds-card, rrds-page-title" },
                { el: "Design tokens", convention: "--kebab-case", example: "--primary, --sidebar-background" },
                { el: "Props", convention: "camelCase", example: "isActive, onSubmit, variant" },
                { el: "Page routes", convention: "kebab-case", example: "/components/data-display" },
                { el: "Color tokens", convention: "semantic names", example: "primary, destructive, muted" },
              ].map((r) => (
                <tr key={r.el} className="border-b last:border-0">
                  <td className="py-2 font-medium">{r.el}</td>
                  <td className="py-2 text-muted-foreground">{r.convention}</td>
                  <td className="py-2"><code className="text-xs bg-muted px-1.5 rounded font-mono">{r.example}</code></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </div>
  );
}

function DosDonts({ dos, donts }: { dos: string[]; donts: string[] }) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <div className="bg-success/5 border border-success/20 rounded-lg p-4">
        <p className="text-xs font-semibold text-success mb-2">✓ Do</p>
        <ul className="space-y-1.5">
          {dos.map((d) => (
            <li key={d} className="text-sm flex gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-success shrink-0 mt-0.5" />{d}</li>
          ))}
        </ul>
      </div>
      <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4">
        <p className="text-xs font-semibold text-destructive mb-2">✗ Don't</p>
        <ul className="space-y-1.5">
          {donts.map((d) => (
            <li key={d} className="text-sm flex gap-2"><XCircle className="h-3.5 w-3.5 text-destructive shrink-0 mt-0.5" />{d}</li>
          ))}
        </ul>
      </div>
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
