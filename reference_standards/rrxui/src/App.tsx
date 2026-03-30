import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SidebarProvider } from "@/components/ui/sidebar";
import { DesignSystemLayout } from "@/components/DesignSystemLayout";
import Index from "./pages/Index";
import ColorsPage from "./pages/foundations/ColorsPage";
import TypographyPage from "./pages/foundations/TypographyPage";
import SpacingPage from "./pages/foundations/SpacingPage";
import IconographyPage from "./pages/foundations/IconographyPage";
import MotionPage from "./pages/foundations/MotionPage";
import BordersShadowsPage from "./pages/foundations/BordersShadowsPage";
import LayoutGridPage from "./pages/foundations/LayoutGridPage";
import ButtonsPage from "./pages/components/ButtonsPage";
import InputsPage from "./pages/components/InputsPage";
import DataDisplayPage from "./pages/components/DataDisplayPage";
import FeedbackPage from "./pages/components/FeedbackPage";
import NavigationComponentsPage from "./pages/components/NavigationComponentsPage";
import OverlaysPage from "./pages/components/OverlaysPage";
import EnterpriseComponentsPage from "./pages/components/EnterpriseComponentsPage";
import SystemStatesPage from "./pages/components/SystemStatesPage";
import DashboardSample from "./pages/samples/DashboardSample";
import AssetManagementSample from "./pages/samples/AssetManagementSample";
import UserManagementSample from "./pages/samples/UserManagementSample";
import UserProfileSample from "./pages/samples/UserProfileSample";
import SearchResultsSample from "./pages/samples/SearchResultsSample";
import ErrorPagesSample from "./pages/samples/ErrorPagesSample";
import ConfirmationFlowsSample from "./pages/samples/ConfirmationFlowsSample";
import DesignTokensPage from "./pages/DesignTokensPage";
import DesignSystemMarkdownPage from "./pages/DesignSystemMarkdownPage";
import PatternsPage from "./pages/PatternsPage";
import AnatomyPage from "./pages/governance/AnatomyPage";
import StatesReferencePage from "./pages/governance/StatesReferencePage";
import AccessibilityPage from "./pages/governance/AccessibilityPage";
import ResponsivePage from "./pages/governance/ResponsivePage";
import UsageGuidelinesPage from "./pages/governance/UsageGuidelinesPage";
import ContentGuidelinesPage from "./pages/governance/ContentGuidelinesPage";
import BrandPage from "./pages/governance/BrandPage";
import VersioningPage from "./pages/governance/VersioningPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Sonner />
      <BrowserRouter>
        <SidebarProvider>
          <div className="min-h-screen flex w-full">
            <Routes>
              <Route element={<DesignSystemLayout />}>
                <Route path="/" element={<Index />} />
                <Route path="/foundations/colors" element={<ColorsPage />} />
                <Route path="/foundations/typography" element={<TypographyPage />} />
                <Route path="/foundations/spacing" element={<SpacingPage />} />
                <Route path="/foundations/iconography" element={<IconographyPage />} />
                <Route path="/foundations/motion" element={<MotionPage />} />
                <Route path="/foundations/borders-shadows" element={<BordersShadowsPage />} />
                <Route path="/foundations/layout-grid" element={<LayoutGridPage />} />
                <Route path="/components/buttons" element={<ButtonsPage />} />
                <Route path="/components/inputs" element={<InputsPage />} />
                <Route path="/components/data-display" element={<DataDisplayPage />} />
                <Route path="/components/feedback" element={<FeedbackPage />} />
                <Route path="/components/navigation" element={<NavigationComponentsPage />} />
                <Route path="/components/overlays" element={<OverlaysPage />} />
                <Route path="/components/enterprise" element={<EnterpriseComponentsPage />} />
                <Route path="/components/system-states" element={<SystemStatesPage />} />
                <Route path="/patterns" element={<PatternsPage />} />
                <Route path="/tokens" element={<DesignTokensPage />} />
                <Route path="/docs/design-system" element={<DesignSystemMarkdownPage />} />
                <Route path="/governance/anatomy" element={<AnatomyPage />} />
                <Route path="/governance/states" element={<StatesReferencePage />} />
                <Route path="/governance/accessibility" element={<AccessibilityPage />} />
                <Route path="/governance/responsive" element={<ResponsivePage />} />
                <Route path="/governance/usage" element={<UsageGuidelinesPage />} />
                <Route path="/governance/content" element={<ContentGuidelinesPage />} />
                <Route path="/governance/brand" element={<BrandPage />} />
                <Route path="/governance/versioning" element={<VersioningPage />} />
                <Route path="/samples/dashboard" element={<DashboardSample />} />
                <Route path="/samples/asset-management" element={<AssetManagementSample />} />
                <Route path="/samples/user-management" element={<UserManagementSample />} />
                <Route path="/samples/user-profile" element={<UserProfileSample />} />
                <Route path="/samples/search-results" element={<SearchResultsSample />} />
                <Route path="/samples/error-pages" element={<ErrorPagesSample />} />
                <Route path="/samples/confirmation-flows" element={<ConfirmationFlowsSample />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </SidebarProvider>
      </BrowserRouter>
    </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
