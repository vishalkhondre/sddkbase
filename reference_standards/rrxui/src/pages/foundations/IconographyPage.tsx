import {
  AlertCircle, ArrowRight, Bell, Check, ChevronDown, ChevronRight,
  Download, Edit, Eye, Filter, Home, Layers, Lock, Mail, Menu,
  MoreHorizontal, Plus, Search, Settings, Trash2, Upload, User, X,
  Activity, BarChart3, Clock, FileText, Globe, Heart, Info, Link,
  MapPin, Monitor, Phone, Shield, Star, Zap,
} from "lucide-react";

const iconSizes = [
  { label: "xs", size: 12, usage: "Inline indicators, badges" },
  { label: "sm", size: 16, usage: "Buttons, inputs, table actions" },
  { label: "md", size: 20, usage: "Navigation items, list icons" },
  { label: "lg", size: 24, usage: "Page headers, feature highlights" },
  { label: "xl", size: 32, usage: "Empty states, hero sections" },
];

const categories = [
  {
    title: "Navigation",
    icons: [
      { Icon: Home, name: "Home" }, { Icon: Menu, name: "Menu" }, { Icon: ChevronDown, name: "ChevronDown" },
      { Icon: ChevronRight, name: "ChevronRight" }, { Icon: ArrowRight, name: "ArrowRight" }, { Icon: X, name: "X" },
    ],
  },
  {
    title: "Actions",
    icons: [
      { Icon: Plus, name: "Plus" }, { Icon: Edit, name: "Edit" }, { Icon: Trash2, name: "Trash2" },
      { Icon: Download, name: "Download" }, { Icon: Upload, name: "Upload" }, { Icon: Search, name: "Search" },
      { Icon: Filter, name: "Filter" }, { Icon: MoreHorizontal, name: "MoreHorizontal" },
    ],
  },
  {
    title: "Status & Feedback",
    icons: [
      { Icon: Check, name: "Check" }, { Icon: AlertCircle, name: "AlertCircle" }, { Icon: Info, name: "Info" },
      { Icon: Bell, name: "Bell" }, { Icon: Shield, name: "Shield" }, { Icon: Lock, name: "Lock" },
    ],
  },
  {
    title: "Data & Content",
    icons: [
      { Icon: Eye, name: "Eye" }, { Icon: FileText, name: "FileText" }, { Icon: BarChart3, name: "BarChart3" },
      { Icon: Activity, name: "Activity" }, { Icon: Layers, name: "Layers" }, { Icon: Settings, name: "Settings" },
    ],
  },
  {
    title: "Communication",
    icons: [
      { Icon: Mail, name: "Mail" }, { Icon: Phone, name: "Phone" }, { Icon: Globe, name: "Globe" },
      { Icon: Link, name: "Link" }, { Icon: User, name: "User" }, { Icon: MapPin, name: "MapPin" },
    ],
  },
  {
    title: "Misc",
    icons: [
      { Icon: Heart, name: "Heart" }, { Icon: Star, name: "Star" }, { Icon: Zap, name: "Zap" },
      { Icon: Clock, name: "Clock" }, { Icon: Monitor, name: "Monitor" },
    ],
  },
];

export default function IconographyPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Iconography</h1>
      <p className="rrds-page-subtitle">
        RRDS uses <strong>Lucide React</strong> — a consistent, open-source icon set with 1,000+ icons.
        All icons are outlined, 24×24 base, and stroke-width 2.
      </p>

      {/* Icon Library */}
      <h2 className="text-lg font-semibold mt-8 mb-4">Icon Library</h2>
      <p className="text-sm text-muted-foreground mb-6">
        A curated subset of Lucide icons used across RRDS products, grouped by purpose.
      </p>

      {categories.map((cat) => (
        <div key={cat.title} className="mb-6">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">{cat.title}</h3>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-3">
            {cat.icons.map(({ Icon, name }) => (
              <div key={name} className="rrds-card flex flex-col items-center gap-2 py-3 px-2">
                <Icon className="h-5 w-5 text-foreground" />
                <span className="text-[10px] text-muted-foreground text-center leading-tight">{name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Sizing */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Sizing Scale</h2>
      <p className="text-sm text-muted-foreground mb-4">
        Icons follow the 4px increment scale. Always match icon size to its context.
      </p>
      <div className="rrds-card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-muted/40">
              <th className="text-left p-3 font-medium">Token</th>
              <th className="text-left p-3 font-medium">Size</th>
              <th className="text-left p-3 font-medium">Preview</th>
              <th className="text-left p-3 font-medium">Usage</th>
            </tr>
          </thead>
          <tbody>
            {iconSizes.map((s) => (
              <tr key={s.label} className="border-b last:border-0">
                <td className="p-3 font-mono text-xs text-secondary">{s.label}</td>
                <td className="p-3">{s.size}px</td>
                <td className="p-3"><Star style={{ width: s.size, height: s.size }} className="text-foreground" /></td>
                <td className="p-3 text-muted-foreground">{s.usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Color */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Color Usage</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rrds-card">
          <h3 className="font-semibold text-sm mb-3">Default States</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3"><Bell className="h-5 w-5 text-foreground" /><span className="text-sm">Foreground — primary actions</span></div>
            <div className="flex items-center gap-3"><Bell className="h-5 w-5 text-muted-foreground" /><span className="text-sm">Muted — secondary / decorative</span></div>
            <div className="flex items-center gap-3"><Bell className="h-5 w-5 text-secondary" /><span className="text-sm">Brand blue — active / selected</span></div>
          </div>
        </div>
        <div className="rrds-card">
          <h3 className="font-semibold text-sm mb-3">Semantic States</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3"><Check className="h-5 w-5 text-success" /><span className="text-sm">Success</span></div>
            <div className="flex items-center gap-3"><AlertCircle className="h-5 w-5 text-destructive" /><span className="text-sm">Error / Destructive</span></div>
            <div className="flex items-center gap-3"><Info className="h-5 w-5 text-secondary" /><span className="text-sm">Informational</span></div>
          </div>
        </div>
      </div>

      {/* Do's and Don'ts */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Do's and Don'ts</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rrds-card border-l-4 border-l-success">
          <h3 className="text-sm font-semibold text-success mb-2">✓ Do</h3>
          <ul className="text-sm text-muted-foreground space-y-1.5">
            <li>Use consistent stroke-width (2) across all icons</li>
            <li>Pair icons with text labels for clarity</li>
            <li>Use semantic colors for status icons</li>
            <li>Maintain 4px padding around clickable icons</li>
            <li>Use <code className="text-xs bg-muted px-1 rounded">lucide-react</code> as the single icon source</li>
          </ul>
        </div>
        <div className="rrds-card border-l-4 border-l-destructive">
          <h3 className="text-sm font-semibold text-destructive mb-2">✗ Don't</h3>
          <ul className="text-sm text-muted-foreground space-y-1.5">
            <li>Mix icon libraries (no FontAwesome, Heroicons, etc.)</li>
            <li>Use filled icons — RRDS is outline-only</li>
            <li>Scale icons beyond the defined size tokens</li>
            <li>Use icons without accessible labels (aria-label or sr-only)</li>
            <li>Use decorative icons that don't aid comprehension</li>
          </ul>
        </div>
      </div>

      {/* Accessibility */}
      <h2 className="text-lg font-semibold mt-10 mb-4">Accessibility</h2>
      <div className="rrds-card">
        <ul className="text-sm space-y-2 text-muted-foreground">
          <li><strong className="text-foreground">Decorative icons:</strong> Use <code className="text-xs bg-muted px-1 rounded">aria-hidden="true"</code> when icon is paired with visible text.</li>
          <li><strong className="text-foreground">Standalone icons:</strong> Add <code className="text-xs bg-muted px-1 rounded">aria-label</code> or wrap with <code className="text-xs bg-muted px-1 rounded">sr-only</code> text.</li>
          <li><strong className="text-foreground">Interactive icons:</strong> Ensure a minimum 44×44px touch target for mobile.</li>
          <li><strong className="text-foreground">Contrast:</strong> Icons must meet WCAG 3:1 contrast ratio against their background.</li>
        </ul>
      </div>
    </div>
  );
}
