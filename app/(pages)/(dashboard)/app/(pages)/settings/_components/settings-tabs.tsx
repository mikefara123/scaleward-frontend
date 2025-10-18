"use client";

/**
 * Settings Tabs Component
 * Tab navigation for settings pages with URL-based routing
 */

import { routes } from "@/app/_constants/routes";
import { cn } from "@/app/_lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

type SettingsTab = {
  label: string;
  href: string;
  value: string;
};

const tabs: SettingsTab[] = [
  {
    label: "Version Control",
    href: routes.settings.versionControl.index,
    value: "version-control",
  },
  {
    label: "Environment Variables",
    href: routes.settings.environmentVariables,
    value: "environment-variables",
  },
  {
    label: "Secrets",
    href: routes.settings.secrets,
    value: "secrets",
  },
];

export function SettingsTabs() {
  const pathname = usePathname();

  // Determine active tab based on current pathname
  const activeTab = tabs.find((tab) => pathname.startsWith(tab.href))?.value;

  return (
    <div className="border-b border-border">
      <nav
        className="flex gap-6 overflow-x-auto"
        aria-label="Settings navigation"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.value;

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
  );
}
