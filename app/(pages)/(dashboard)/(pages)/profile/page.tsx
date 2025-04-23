import { Suspense } from "react";
import { ProfileDetail, UserProjects } from "./_components";
import { Skeleton } from "@/components/ui";

export default function ProfilePage() {
  return (
    <div className="container mx-auto py-6 space-y-8">
      <h1 className="text-3xl font-bold">Profile Overview</h1>

      <Suspense fallback={<Skeleton className="h-[400px] w-full" />}>
        <ProfileDetail />
      </Suspense>

      <Suspense fallback={<Skeleton className="h-[400px] w-full" />}>
        <UserProjects />
      </Suspense>
    </div>
  );
}
