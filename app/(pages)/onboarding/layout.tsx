import { ThemeProvider } from "@components/theme-provider";
import { SidebarInset, SidebarProvider } from "@components/ui";
import { Header } from "@layouts/header";
import { OnboardingStoreInitializer } from "@store/OnboardingStoreInitializer";
import { ProjectStoreInitializer } from "@store/ProjectStoreInitializer";
import { OnboardingSidebar } from "./_components";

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
          <ProjectStoreInitializer />
          <OnboardingStoreInitializer />
          <Header hideProjectSwitch hideChatSidebarTrigger hideSidebarTrigger />
          <div className="flex flex-1">
            <SidebarInset>
              <div className="flex flex-1">{children}</div>
            </SidebarInset>
            <OnboardingSidebar />
          </div>
        </SidebarProvider>
      </ThemeProvider>
    </div>
  );
}
