import { Link } from "react-router-dom";
import {
  Palette,
  Type,
  Grid3X3,
  MousePointer2,
  TextCursorInput,
  Table,
  Bell,
  Navigation,
  Layers,
  LayoutDashboard,
  Server,
  Users,
  Code2,
  Home,
  LayoutGrid,
  Sparkles,
  Play,
  BoxSelect,
  Briefcase,
  ToggleLeft,
  Scan,
  ToggleRight,
  Shield,
  Smartphone,
  BookOpen,
  FileText,
  Paintbrush,
  GitBranch,
  ScrollText,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const sections = [
  {
    label: "Overview",
    items: [{ title: "Home", url: "/", icon: Home }],
  },
  {
    label: "Foundations",
    items: [
      { title: "Colors", url: "/foundations/colors", icon: Palette },
      { title: "Typography", url: "/foundations/typography", icon: Type },
      { title: "Spacing & Layout", url: "/foundations/spacing", icon: Grid3X3 },
      { title: "Iconography", url: "/foundations/iconography", icon: Sparkles },
      { title: "Motion", url: "/foundations/motion", icon: Play },
      { title: "Borders & Shadows", url: "/foundations/borders-shadows", icon: BoxSelect },
      { title: "Layout & Grid", url: "/foundations/layout-grid", icon: Grid3X3 },
    ],
  },
  {
    label: "Components",
    items: [
      { title: "Buttons", url: "/components/buttons", icon: MousePointer2 },
      { title: "Inputs", url: "/components/inputs", icon: TextCursorInput },
      { title: "Data Display", url: "/components/data-display", icon: Table },
      { title: "Feedback", url: "/components/feedback", icon: Bell },
      { title: "Navigation", url: "/components/navigation", icon: Navigation },
      { title: "Overlays", url: "/components/overlays", icon: Layers },
      { title: "Enterprise", url: "/components/enterprise", icon: Briefcase },
      { title: "System States", url: "/components/system-states", icon: ToggleLeft },
    ],
  },
  {
    label: "Governance",
    items: [
      { title: "Component Anatomy", url: "/governance/anatomy", icon: Scan },
      { title: "States Reference", url: "/governance/states", icon: ToggleRight },
      { title: "Accessibility", url: "/governance/accessibility", icon: Shield },
      { title: "Responsive", url: "/governance/responsive", icon: Smartphone },
      { title: "Usage Guidelines", url: "/governance/usage", icon: BookOpen },
      { title: "Content Guidelines", url: "/governance/content", icon: FileText },
      { title: "Brand & Dark Mode", url: "/governance/brand", icon: Paintbrush },
      { title: "Versioning", url: "/governance/versioning", icon: GitBranch },
    ],
  },
  {
    label: "Patterns",
    items: [{ title: "Page Patterns", url: "/patterns", icon: LayoutGrid }],
  },
  {
    label: "Sample Screens",
    items: [
      { title: "Dashboard", url: "/samples/dashboard", icon: LayoutDashboard },
      { title: "Asset Management", url: "/samples/asset-management", icon: Server },
      { title: "User Management", url: "/samples/user-management", icon: Users },
      { title: "User Profile", url: "/samples/user-profile", icon: Users },
      { title: "Search Results", url: "/samples/search-results", icon: Navigation },
      { title: "Error Pages", url: "/samples/error-pages", icon: Shield },
      { title: "Confirmation Flows", url: "/samples/confirmation-flows", icon: Bell },
    ],
  },
  {
    label: "Resources",
    items: [
      { title: "Design Tokens", url: "/tokens", icon: Code2 },
      { title: "Specification (MD)", url: "/docs/design-system", icon: ScrollText },
    ],
  },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <div className="p-4 border-b border-sidebar-border">
        <Link to="/" className="block">
          {!collapsed && (
            <div>
              <h2 className="text-sm font-bold text-sidebar-primary tracking-wide hover:text-secondary transition-colors">RRDS</h2>
              <p className="text-[10px] text-sidebar-foreground/60 mt-0.5">Design System v1.0</p>
            </div>
          )}
          {collapsed && <h2 className="text-xs font-bold text-sidebar-primary text-center hover:text-secondary transition-colors">RR</h2>}
        </Link>
      </div>
      <SidebarContent>
        {sections.map((section) => (
          <SidebarGroup key={section.label}>
            <SidebarGroupLabel className="text-sidebar-foreground/50 text-[10px] uppercase tracking-widest">
              {!collapsed && section.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton
                      asChild
                      isActive={location.pathname === item.url}
                      tooltip={item.title}
                    >
                      <NavLink
                        to={item.url}
                        end={item.url === "/"}
                        className="text-sidebar-foreground/80 hover:text-sidebar-primary hover:bg-sidebar-accent"
                        activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        {!collapsed && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
