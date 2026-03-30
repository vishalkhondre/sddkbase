import { Check, X } from "lucide-react";

const colorGroups = [
  {
    title: "Primary Colors",
    colors: [
      { name: "Navy Blue", var: "--primary", hex: "#002F6C", usage: "Primary brand, headers, CTA buttons" },
      { name: "Blue", var: "--secondary", hex: "#005EB8", usage: "Links, interactive elements, secondary actions" },
      { name: "Light Blue", var: "--muted", hex: "#E6F0FA", usage: "Backgrounds, highlights, selected states" },
    ],
  },
  {
    title: "Accent Colors",
    colors: [
      { name: "Green", var: "--success", hex: "#78BE20", usage: "Success states, positive indicators, active status" },
      { name: "Light Green", var: "--light-green", hex: "#DFF2BF", usage: "Success backgrounds, positive badges" },
    ],
  },
  {
    title: "Neutral Colors",
    colors: [
      { name: "White", var: "--card", hex: "#FFFFFF", usage: "Card backgrounds, surfaces" },
      { name: "Light Gray", var: "--background", hex: "#F5F7FA", usage: "Page backgrounds" },
      { name: "Medium Gray", var: "--muted-foreground", hex: "#6B7280", usage: "Secondary text, captions" },
      { name: "Dark Gray", var: "--foreground", hex: "#1F2937", usage: "Primary text, headings" },
    ],
  },
  {
    title: "Semantic Colors",
    colors: [
      { name: "Destructive", var: "--destructive", hex: "#DC2626", usage: "Errors, destructive actions, alerts" },
      { name: "Warning", var: "--warning", hex: "#F59E0B", usage: "Warnings, caution states" },
      { name: "Success", var: "--success", hex: "#78BE20", usage: "Success confirmations, active status" },
    ],
  },
];

export default function ColorsPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Colors</h1>
      <p className="rrds-page-subtitle">
        The RRDS color palette is designed for enterprise clarity and accessibility. All colors meet WCAG 2.1 AA contrast requirements.
      </p>

      {colorGroups.map((group) => (
        <div key={group.title} className="mb-10">
          <h2 className="text-lg font-semibold mb-4">{group.title}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {group.colors.map((c) => (
              <div key={c.name} className="rrds-card p-0 overflow-hidden">
                <div className="h-20" style={{ backgroundColor: c.hex }} />
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm">{c.name}</span>
                    <code className="text-xs text-muted-foreground font-mono">{c.hex}</code>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{c.usage}</p>
                  <code className="text-[10px] text-muted-foreground font-mono">var({c.var})</code>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Do's and Don'ts */}
      <div className="mt-12">
        <h2 className="text-lg font-semibold mb-4">Usage Guidelines</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rrds-do">
            <div className="flex items-center gap-2 mb-2">
              <Check className="h-4 w-4 text-success" />
              <span className="font-semibold text-sm">Do</span>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Use Navy Blue for primary CTAs and headers</li>
              <li>• Use semantic colors for status indicators</li>
              <li>• Maintain contrast ratios above 4.5:1</li>
              <li>• Use Light Blue for selected/hover backgrounds</li>
            </ul>
          </div>
          <div className="rrds-dont">
            <div className="flex items-center gap-2 mb-2">
              <X className="h-4 w-4 text-destructive" />
              <span className="font-semibold text-sm">Don't</span>
            </div>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Don't use color as the sole indicator of state</li>
              <li>• Don't combine Blue text on Navy backgrounds</li>
              <li>• Don't use Green for non-success semantics</li>
              <li>• Don't override semantic color meanings</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
