import { NoCreditAlert } from "@billing/_components";
import { CookieConsent } from "@components/cookie-consent";
import { DynamicBreadcrumb } from "@components/dynamic-breadcrumb";
import { ThemeProvider } from "@components/theme-provider";
import { SidebarInset, SidebarProvider } from "@components/ui";
import { Header } from "@layouts/header";
import {
  ConditionalSidebarLeft,
  ConditionalSidebarRight,
} from "@layouts/sidebar";
import { ProjectStoreInitializer } from "@store/ProjectStoreInitializer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Manage your projects, track requests, monitor tasks, and collaborate with your team in the Scaleward dashboard.",
  keywords: [
    "dashboard",
    "project management",
    "requests",
    "tasks",
    "team collaboration",
    "scaleward",
  ],
  alternates: {
    canonical: "/app",
  },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="[--header-height:calc(theme(spacing.16))]">
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <SidebarProvider className="flex flex-col" defaultOpen={false}>
          <CookieConsent variant="small" />
          <ProjectStoreInitializer />
          {/* <OnboardingStoreInitializer /> */}
          <NoCreditAlert />
          <Header hideSidebarTrigger />
          <div className="flex flex-1">
            <ConditionalSidebarLeft />
            <SidebarInset className="@container">
              <DynamicBreadcrumb />
              <div className="flex flex-col gap-4 p-4 pt-0 overflow-auto h-full w-full">
                {children}
              </div>
            </SidebarInset>
            <ConditionalSidebarRight />
          </div>
        </SidebarProvider>
      </ThemeProvider>
    </div>
  );
}
