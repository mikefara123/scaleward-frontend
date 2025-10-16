import { Skeleton } from "@components/ui";
import { PagesLayout } from "@layout";
import { Metadata } from "next";
import { Suspense } from "react";
import { ProfileDetail } from "./_components";

export const metadata: Metadata = {
  title: "Profile",
  description:
    "View and manage your profile information, account settings, and project assignments in Scaleward.",
  keywords: [
    "profile",
    "account settings",
    "user profile",
    "project assignments",
    "account management",
  ],
};

export default function ProfilePage() {
  return (
    <PagesLayout
      className="gap-4"
      title="Profile Overview"
      description="Your personal and contact details"
    >
      <Suspense fallback={<Skeleton className="h-[400px] w-full" />}>
        <ProfileDetail />
      </Suspense>
    </PagesLayout>
  );
}
