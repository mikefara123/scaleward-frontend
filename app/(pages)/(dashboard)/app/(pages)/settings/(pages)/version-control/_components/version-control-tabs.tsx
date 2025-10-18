"use client";

/**
 * Version Control Sub-tabs Component
 * Tab navigation for different version control providers
 */

import { routes } from "@/app/_constants/routes";
import { cn } from "@/app/_lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

type VersionControlTab = {
  label: string;
  href: string;
  value: string;
  comingSoon?: boolean;
};

const tabs: VersionControlTab[] = [
  {
    label: "GitHub",
    href: routes.settings.versionControl.github,
    value: "github",
  },
  {
    label: "GitLab",
    href: routes.settings.versionControl.gitlab,
    value: "gitlab",
    comingSoon: true,
  },
  {
    label: "Azure",
    href: routes.settings.versionControl.azure,
    value: "azure",
    comingSoon: true,
  },
  {
    label: "Upload",
    href: routes.settings.versionControl.upload,
    value: "upload",
  },
];

export function VersionControlTabs() {
  const pathname = usePathname();

  // Determine active tab based on current pathname
  const activeTab = tabs.find((tab) => pathname === tab.href)?.value;

  return (
    <div className="space-y-4">
      {/* Title Section */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Version Control</h2>
        <p className="text-muted-foreground mt-1">
          Connect your repositories or upload source code directly
        </p>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-border">
        <nav
          className="flex gap-6 overflow-x-auto"
          aria-label="Version control navigation"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.value;
            const isDisabled = tab.comingSoon;

            if (isDisabled) {
              return (
                <div
                  key={tab.value}
                  className={cn(
                    "relative whitespace-nowrap px-1 py-3 text-sm font-medium transition-colors",
                    "text-muted-foreground cursor-not-allowed opacity-50"
                  )}
                >
                  <span className="flex items-center gap-2">
                    {tab.label}
                    <span className="text-xs rounded-full bg-muted px-2 py-0.5 font-normal">
                      Coming Soon
                    </span>
                  </span>
                </div>
              );
            }

            return (
              <Link
                key={tab.value}
                href={tab.href}
                className={cn(
                  "relative whitespace-nowrap px-1 py-3 text-sm font-medium transition-colors",
                  "hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
