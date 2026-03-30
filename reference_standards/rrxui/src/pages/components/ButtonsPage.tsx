import { Button } from "@/components/ui/button";
import { Loader2, Plus, Download, Trash2 } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";

export default function ButtonsPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Buttons</h1>
      <p className="rrds-page-subtitle">Buttons trigger actions. Use the right variant for the right context.</p>

      <Section title="Variants">
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </Section>

      <Section title="Sizes">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon"><Plus className="h-4 w-4" /></Button>
        </div>
      </Section>

      <Section title="States">
        <div className="flex flex-wrap gap-3">
          <Button>Default</Button>
          <Button disabled>Disabled</Button>
          <Button disabled><Loader2 className="h-4 w-4 animate-spin" />Loading</Button>
        </div>
      </Section>

      <Section title="With Icons">
        <div className="flex flex-wrap gap-3">
          <Button><Plus className="h-4 w-4" /> Add Item</Button>
          <Button variant="outline"><Download className="h-4 w-4" /> Export</Button>
          <Button variant="destructive"><Trash2 className="h-4 w-4" /> Delete</Button>
        </div>
      </Section>

      <Section title="Usage Guidelines">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rrds-do">
            <p className="font-semibold text-sm mb-2">✓ Do</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Use Primary for the most important action on a page</li>
              <li>• Use one Primary button per section</li>
              <li>• Include loading state for async actions</li>
            </ul>
          </div>
          <div className="rrds-dont">
            <p className="font-semibold text-sm mb-2">✗ Don't</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Don't use multiple Primary buttons in one section</li>
              <li>• Don't use Destructive for non-destructive actions</li>
              <li>• Don't use Link variant for primary actions</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section title="Code">
        <CodeBlock
          title="Button usage"
          code={`import { Button } from "@/components/ui/button";
import { Plus, Loader2 } from "lucide-react";

// Variants
<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Plus className="h-4 w-4" /></Button>

// With icon
<Button><Plus className="h-4 w-4" /> Add Item</Button>

// Loading state
<Button disabled><Loader2 className="h-4 w-4 animate-spin" /> Loading</Button>`}
        />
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
