import { Outlet } from "react-router-dom";
import { AppSidebar } from "./AppSidebar";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/ThemeToggle";

export function DesignSystemLayout() {
  return (
    <>
      <AppSidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 flex items-center border-b bg-card px-4 gap-3 shrink-0">
          <SidebarTrigger />
          <div className="h-5 w-px bg-border" />
          <span className="text-sm font-semibold text-primary">RRDS</span>
          <span className="text-xs text-muted-foreground">Regal Rexnord Design System</span>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </>
  );
}
