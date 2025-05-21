import { DynamicBreadcrumb } from "@components/dynamic-breadcrumb";
import { ThemeProvider } from "@components/theme-provider";
import { SidebarInset, SidebarProvider } from "@components/ui";
import { Header } from "@layouts/header";
import { SidebarLeft, SidebarRight } from "@layouts/sidebar";
import { ProjectStoreInitializer } from "@store/ProjectStoreInitializer";
import { NoCreditAlert } from "@billing/_components";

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
          <NoCreditAlert />
          <Header />
          <div className="flex flex-1">
            <SidebarLeft />
            <SidebarInset>
              <DynamicBreadcrumb />
              <div className="flex flex-1 flex-col gap-4 p-4 pt-0 overflow-auto">
                {children}
              </div>
            </SidebarInset>
            <SidebarRight />
          </div>
        </SidebarProvider>
      </ThemeProvider>
    </div>
  );
}
