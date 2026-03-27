import { Link } from "react-router-dom";
import { LayoutDashboard, Table, FileText, BarChart3, Settings, Users, ArrowRight } from "lucide-react";

const patterns = [
  {
    title: "Dashboard Layout",
    desc: "Sidebar navigation + KPI cards + charts + data tables. The primary layout for operational views.",
    icon: LayoutDashboard,
    link: "/samples/dashboard",
  },
  {
    title: "Data Table Page",
    desc: "Filter bar + searchable, sortable table with pagination. Used for asset lists, logs, and records.",
    icon: Table,
    link: "/samples/asset-management",
  },
  {
    title: "User Management",
    desc: "User table + role assignment + permission matrix. Admin panel pattern for RBAC.",
    icon: Users,
    link: "/samples/user-management",
  },
  {
    title: "Detail Page",
    desc: "Breadcrumb + tabs + metrics + history. Master-detail view for individual records.",
    icon: FileText,
    link: null,
  },
  {
    title: "Analytics Page",
    desc: "KPI row + multiple chart types + trend indicators. For data analysis and reporting.",
    icon: BarChart3,
    link: null,
  },
  {
    title: "Settings Page",
    desc: "Sectioned form layout with save/cancel. Used for configuration and preferences.",
    icon: Settings,
    link: null,
  },
];

export default function PatternsPage() {
  return (
    <div className="rrds-section max-w-5xl animate-fade-in">
      <h1 className="rrds-page-title">Page Patterns</h1>
      <p className="rrds-page-subtitle">Reusable layout patterns for enterprise product screens.</p>

      <div className="grid sm:grid-cols-2 gap-4">
        {patterns.map((p) => (
          <div key={p.title} className="rrds-card flex flex-col">
            <div className="flex items-start gap-3 mb-3">
              <div className="p-2 bg-accent rounded-md shrink-0">
                <p.icon className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{p.desc}</p>
              </div>
            </div>
            {p.link ? (
              <Link to={p.link} className="mt-auto text-xs text-secondary font-medium flex items-center gap-1 hover:underline">
                View Example <ArrowRight className="h-3 w-3" />
              </Link>
            ) : (
              <span className="mt-auto text-xs text-muted-foreground">Coming soon</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
