import { Skeleton } from "@components/ui";
import { PagesLayout } from "@layout";
import { Suspense } from "react";
import { ProfileDetail, UserProjects } from "./_components";

export default function ProfilePage() {
  return (
    <PagesLayout className="gap-4" title="Profile Overview">
      <div className="flex flex-col gap-4">
        <Suspense fallback={<Skeleton className="h-[400px] w-full" />}>
          <ProfileDetail />
        </Suspense>

        <Suspense fallback={<Skeleton className="h-[400px] w-full" />}>
          <UserProjects />
        </Suspense>
      </div>
    </PagesLayout>
  );
}
