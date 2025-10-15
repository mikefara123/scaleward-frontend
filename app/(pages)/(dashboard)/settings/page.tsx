import { Typography } from "@components/ui";
import { PagesLayout } from "@layouts/pages-layout";

export default function SettingsPage() {
  return (
    <PagesLayout
      title="Settings"
      description="Manage your account settings and preferences"
    >
      <div className="space-y-6">
        <div className="rounded-lg border p-6">
          <Typography
            variant="body_m_regular"
            className="text-muted-foreground"
          >
            Settings page coming soon. Configure your account preferences,
            notifications, and application settings here.
          </Typography>
        </div>
      </div>
    </PagesLayout>
  );
}
