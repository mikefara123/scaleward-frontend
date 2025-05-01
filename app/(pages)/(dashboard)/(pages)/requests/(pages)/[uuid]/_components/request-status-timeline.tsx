"use client";

import { Skeleton } from "@components/ui";
import { StatusHistory } from "@components/status-history";
import { useProjectStore } from "@store/useProjectStore";
import { useGetRequestStatusHistory } from "../_hooks";

export function RequestStatusTimeline({
  requestUuid,
}: {
  requestUuid: string;
}) {
  const { activeProject } = useProjectStore();
  const { data: statusHistoryData, isLoading } = useGetRequestStatusHistory({
    requestUuid,
    projectUuid: activeProject?.uuid as string,
  });
  const statusHistory = statusHistoryData?.result || [];

  if (isLoading) {
    return <Skeleton className="h-64 w-full" />;
  }

  return <StatusHistory label="Request Progress" data={statusHistory} />;
}
