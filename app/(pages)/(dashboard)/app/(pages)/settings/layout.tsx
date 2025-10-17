/**
 * Settings Layout
 * Provides consistent layout and tab navigation for all settings pages
 */

import { PagesLayout } from "@/app/_layouts/pages-layout";
import { SettingsTabs } from "./_components";

type SettingsLayoutProps = {
  children: React.ReactNode;
};

export default function SettingsLayout({ children }: SettingsLayoutProps) {
  return (
    <PagesLayout
      title="Settings"
      description="Manage your account settings and integrations"
    >
      <div className="space-y-6">
        <SettingsTabs />
        <div className="py-4">{children}</div>
      </div>
    </PagesLayout>
  );
}
