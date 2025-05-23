"use client";
import { ThemeProvider } from "@components/theme-provider";
import { SidebarInset, SidebarProvider } from "@components/ui";
import { routes } from "@constants/routes";
import { Header } from "@layouts/header";
import { OnboardingStoreInitializer } from "@store/OnboardingStoreInitializer";
import { ProjectStoreInitializer } from "@store/ProjectStoreInitializer";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  OnboardingSidebar,
  OnboardingStatusBar,
  OnboardingUpdateInformationDialog,
} from "./_components";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isOnboarding = pathname === routes.onboarding.ai;

  // add overflow-hidden to body
  useEffect(() => {
    document.body.classList.add("overflow-hidden");
  }, []);

  return (
    <div className="[--header-height:calc(theme(spacing.16))] [--onboarding-statusbar-height:100px]">
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <SidebarProvider className="flex flex-col" defaultOpen={false}>
          <ProjectStoreInitializer />
          <OnboardingStoreInitializer />
          <OnboardingUpdateInformationDialog />
          <Header hideProjectSwitch hideChatSidebarTrigger hideSidebarTrigger />
          <div className="flex flex-1">
            <SidebarInset className="p-4">
              <div className="container mx-auto max-w-5xl">
                <OnboardingStatusBar />
              </div>
              <div className="flex flex-1 container mx-auto max-w-5xl">
                {children}
              </div>
            </SidebarInset>
            {isOnboarding && <OnboardingSidebar />}
          </div>
        </SidebarProvider>
      </ThemeProvider>
    </div>
  );
}
