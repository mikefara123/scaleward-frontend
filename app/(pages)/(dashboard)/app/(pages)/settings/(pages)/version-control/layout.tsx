/**
 * Version Control Layout
 * Provides sub-tab navigation for version control pages
 */

import { VersionControlTabs } from "./_components";

type VersionControlLayoutProps = {
  children: React.ReactNode;
};

export default function VersionControlLayout({
  children,
}: VersionControlLayoutProps) {
  return (
    <div className="space-y-6">
      <VersionControlTabs />
      {children}
    </div>
  );
}
