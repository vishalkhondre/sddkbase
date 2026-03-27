import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Button } from "@/components/ui/button";
import { ChevronRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { CodeBlock } from "@/components/CodeBlock";

/* ─── Interactive Stepper/Wizard ─── */
const wizardSteps = [
  { title: "Details", desc: "Basic information" },
  { title: "Configuration", desc: "Settings & parameters" },
  { title: "Review", desc: "Verify & confirm" },
  { title: "Deploy", desc: "Launch to production" },
];

function StepperWizardDemo() {
  const [current, setCurrent] = useState(1);

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        {wizardSteps.map((step, i) => (
          <div key={step.title} className="flex items-center">
            <button
              onClick={() => setCurrent(i)}
              className="flex items-center gap-2 group"
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors",
                i < current && "bg-primary text-primary-foreground",
                i === current && "bg-primary text-primary-foreground ring-2 ring-primary/30 ring-offset-2 ring-offset-background",
                i > current && "bg-muted text-muted-foreground"
              )}>
                {i < current ? <Check className="h-4 w-4" /> : i + 1}
              </div>
              <div className="text-left hidden sm:block">
                <p className={cn("text-sm", i <= current ? "font-medium" : "text-muted-foreground")}>{step.title}</p>
                <p className="text-[10px] text-muted-foreground">{step.desc}</p>
              </div>
            </button>
            {i < wizardSteps.length - 1 && (
              <div className={cn("w-8 md:w-16 h-px mx-2", i < current ? "bg-primary" : "bg-border")} />
            )}
          </div>
        ))}
      </div>
      <div className="border rounded-lg p-6 bg-muted/30 min-h-[100px]">
        <h4 className="font-semibold mb-1">{wizardSteps[current].title}</h4>
        <p className="text-sm text-muted-foreground">
          Step {current + 1} of {wizardSteps.length} — {wizardSteps[current].desc}. Form content would go here.
        </p>
      </div>
      <div className="flex justify-between">
        <Button variant="outline" onClick={() => setCurrent(Math.max(0, current - 1))} disabled={current === 0}>
          Back
        </Button>
        <Button onClick={() => setCurrent(Math.min(wizardSteps.length - 1, current + 1))} disabled={current === wizardSteps.length - 1}>
          {current === wizardSteps.length - 2 ? "Deploy" : "Next"}
        </Button>
      </div>
    </div>
  );
}

export default function NavigationComponentsPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Navigation</h1>
      <p className="rrds-page-subtitle">Components for moving through content and hierarchies.</p>

      <Section title="Breadcrumbs">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator><ChevronRight className="h-3 w-3" /></BreadcrumbSeparator>
            <BreadcrumbItem><BreadcrumbLink href="/">Assets</BreadcrumbLink></BreadcrumbItem>
            <BreadcrumbSeparator><ChevronRight className="h-3 w-3" /></BreadcrumbSeparator>
            <BreadcrumbItem><BreadcrumbLink>Bearing Assembly #12</BreadcrumbLink></BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </Section>

      <Section title="Tabs">
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="metrics">Metrics</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="mt-4">
            <p className="text-sm text-muted-foreground">Overview tab content. Use tabs to organize related content.</p>
          </TabsContent>
          <TabsContent value="metrics" className="mt-4">
            <p className="text-sm text-muted-foreground">Metrics and performance data would appear here.</p>
          </TabsContent>
          <TabsContent value="history" className="mt-4">
            <p className="text-sm text-muted-foreground">Historical records and audit trail content.</p>
          </TabsContent>
          <TabsContent value="settings" className="mt-4">
            <p className="text-sm text-muted-foreground">Configuration settings for this resource.</p>
          </TabsContent>
        </Tabs>
      </Section>

      <Section title="Stepper / Wizard">
        <p className="text-sm text-muted-foreground mb-4">Interactive multi-step flow with progress tracking, back/next navigation, and completed state indicators.</p>
        <StepperWizardDemo />
      </Section>

      <Section title="Pagination">
        <Pagination>
          <PaginationContent>
            <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
            <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem>
            <PaginationItem><PaginationNext href="#" /></PaginationItem>
          </PaginationContent>
        </Pagination>
      </Section>

      <Section title="Code">
        <CodeBlock
          title="Navigation components usage"
          code={`import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Pagination, PaginationContent, PaginationItem, PaginationLink } from "@/components/ui/pagination";

// Tabs
<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="metrics">Metrics</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Content here</TabsContent>
</Tabs>

// Breadcrumbs
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbLink>Current</BreadcrumbLink></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>

// Pagination
<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationLink isActive>1</PaginationLink></PaginationItem>
  </PaginationContent>
</Pagination>`}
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
