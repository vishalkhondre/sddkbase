import { Link } from "react-router-dom";
import {
  Palette,
  Type,
  Grid3X3,
  MousePointer2,
  LayoutDashboard,
  Code2,
  ArrowRight,
  Layers,
  Shield,
  Zap,
  Eye,
  Accessibility,
} from "lucide-react";

const quickLinks = [
  { title: "Colors", desc: "Brand palette & usage guidelines", icon: Palette, href: "/foundations/colors" },
  { title: "Typography", desc: "Type scale & hierarchy", icon: Type, href: "/foundations/typography" },
  { title: "Components", desc: "Full UI component library", icon: MousePointer2, href: "/components/buttons" },
  { title: "Spacing", desc: "8px grid & layout system", icon: Grid3X3, href: "/foundations/spacing" },
  { title: "Dashboard", desc: "Sample enterprise screen", icon: LayoutDashboard, href: "/samples/dashboard" },
  { title: "Tokens", desc: "CSS & JSON design tokens", icon: Code2, href: "/tokens" },
];

const principles = [
  { icon: Eye, title: "Clarity", desc: "Enterprise-first design prioritizing readability and usability over decoration" },
  { icon: Layers, title: "Consistency", desc: "Unified patterns across all products — from IoT dashboards to AI platforms" },
  { icon: Zap, title: "Performance", desc: "Lightweight, fast-rendering components designed for data-heavy interfaces" },
  { icon: Shield, title: "Reliability", desc: "Production-tested patterns with built-in error handling and edge cases" },
  { icon: Accessibility, title: "Accessibility", desc: "WCAG 2.1 AA compliant with proper contrast, focus states, and ARIA patterns" },
];

export default function Index() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="bg-primary px-8 py-16 md:py-24">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-secondary/30 text-primary-foreground/80 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-success rounded-full" />
            v1.0 — Production Ready
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground leading-tight mb-4">
            Regal Rexnord<br />Design System
          </h1>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mb-8 leading-relaxed">
            Unified UI foundation for Industrial Intelligence Platforms. Built for consistency, 
            scalability, and design standardization across SaaS products, IoT platforms, 
            and AI/ML applications.
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link
              to="/foundations/colors"
              className="inline-flex items-center gap-2 bg-primary-foreground text-primary font-medium px-5 py-2.5 rounded-md text-sm hover:bg-primary-foreground/90 transition-colors"
            >
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/components/buttons"
              className="inline-flex items-center gap-2 border border-primary-foreground/30 text-primary-foreground font-medium px-5 py-2.5 rounded-md text-sm hover:bg-primary-foreground/10 transition-colors"
            >
              Browse Components
            </Link>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="rrds-section max-w-6xl mx-auto">
        <h2 className="rrds-page-title">Design Principles</h2>
        <p className="rrds-page-subtitle">The guiding philosophy behind every component and pattern.</p>
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
          {principles.map((p) => (
            <div key={p.title} className="rrds-card group hover:border-secondary/40 transition-colors">
              <p.icon className="h-5 w-5 text-secondary mb-3" />
              <h3 className="font-semibold text-sm mb-1">{p.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Links */}
      <section className="rrds-section max-w-6xl mx-auto">
        <h2 className="rrds-page-title">Explore the System</h2>
        <p className="rrds-page-subtitle">Jump to any section of the design system.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <Link
              key={link.title}
              to={link.href}
              className="rrds-card group hover:border-secondary/40 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="p-2 bg-accent rounded-md">
                  <link.icon className="h-5 w-5 text-secondary" />
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-secondary transition-colors" />
              </div>
              <h3 className="font-semibold mt-4 mb-1">{link.title}</h3>
              <p className="text-sm text-muted-foreground">{link.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-8 py-6 text-center">
        <p className="text-xs text-muted-foreground">
          © 2026 Regal Rexnord. Design System maintained by the Platform Design Team.
        </p>
      </footer>
    </div>
  );
}
